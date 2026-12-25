const WORDS = /\b(?:xp_\w+|sp_configure|sp_oacreate|sp_execute_external_script|OPENROWSET|OPENDATASOURCE|OPENQUERY|SHUTDOWN|WAITFOR|BACKUP|RESTORE|BULK\s+INSERT|(?:CREATE|DROP|ALTER)\s+(?:DATABASE|LOGIN|SERVER)|RECONFIGURE)\b/i;
export const ADVENTURE_WORKS = 'AdventureWorks2025';

export function checkSqlSafety(queryText) {
  if (/\bAdventureWorks\w*\b/i.test(queryText)) {
    return 'Accès à AdventureWorks interdit depuis le bac à sable.';
  }
  if (WORDS.test(queryText)) return 'Cette commande système est réservée à une instance de formation dédiée.';
  return null;
}

export function parseExecution(body, exercises) {
  if (typeof body?.sql !== 'string' || !body.sql.trim()) throw new Error('Veuillez saisir une requête T-SQL.');
  const mode = body.mode ?? 'run';
  if (!['run', 'validate'].includes(mode)) throw new Error('Mode SQL invalide.');
  const exercise = exercises.get(body.exerciseId);
  if (!exercise || exercise.exerciseClass === 'A' || exercise.manualReview) {
    throw new Error('Ce défi ne peut pas être exécuté par le pont SQL Server.');
  }
  const bonus = exercise.source === 'vault-lbd' || exercise.source === 'fil-rouge';
  const database = bonus ? ADVENTURE_WORKS : 'Boutique';
  if (bonus && (exercise.targetDatabase !== ADVENTURE_WORKS || !exercise.readOnly)) {
    throw new Error('Cet exercice se valide dans l’éditeur guidé.');
  }
  const problem = database === ADVENTURE_WORKS ? checkAdventureWorksSelect(body.sql) : checkSqlSafety(body.sql);
  if (problem) throw new Error(problem);
  return { exercise, mode, userSql: body.sql, database };
}

const NON_SELECT = /\b(?:ALTER|BACKUP|BEGIN|BREAK|BULK|CHECKPOINT|CLOSE|COMMIT|CONTINUE|CREATE|DBCC|DEALLOCATE|DECLARE|DELETE|DENY|DISABLE|DROP|ENABLE|END\s+CONVERSATION|EXEC(?:UTE)?|FETCH(?!\s+(?:NEXT|FIRST)\b)|GOTO|GRANT|IF|INSERT|INTO|KILL|MERGE|MOVE|OPEN|PRINT|RAISERROR|RECONFIGURE|RECEIVE|RESTORE|RETURN|REVERT|REVOKE|ROLLBACK|SAVE|SEND|SET|SHUTDOWN|THROW|TRUNCATE|UPDATE|UPDATETEXT|USE|WAITFOR|WHILE|WRITETEXT)\b/i;
const MULTIPART_NAME = /\b[\w#$@]+\s*\.\s*(?:[\w#$@]+\s*)?\.\s*[\w#$@]+/;
const READ_ONLY = 'AdventureWorks2025 accepte uniquement les requêtes SELECT dans cette base.';

function stripSqlLiteralsAndComments(batch) {
  const token = /--[^\r\n]*|\/\*|(?:N)?'(?:''|[^'])*'|\[(?:\]\]|[^\]])*\]|"(?:""|[^"])*"|[^]/giy;
  const fragments = [];
  let match;
  while ((match = token.exec(batch)) !== null) {
    const value = match[0];
    if (value === '/*') {
      const endComment = /\/\*|\*\//g;
      endComment.lastIndex = token.lastIndex;
      let depth = 1;
      let boundary;
      while (depth && (boundary = endComment.exec(batch)) !== null) {
        depth += boundary[0] === '/*' ? 1 : -1;
      }
      if (depth) return '';
      token.lastIndex = endComment.lastIndex;
      fragments.push(' ');
    } else if (value.startsWith('--')) {
      fragments.push(' ');
    } else if (value.length > 1 && /^(?:[Nn]?['"]|\[)/.test(value)) {
      fragments.push(' identifier ');
    } else {
      fragments.push(value);
    }
  }
  return fragments.join('');
}

export function checkAdventureWorksSelect(queryText) {
  if (/\bAdventureWorks(?!2025\b)\w*\b/i.test(queryText)) {
    return 'Accès aux autres bases AdventureWorks interdit depuis le bac à sable.';
  }
  const batches = splitBatches(queryText).map(stripSqlLiteralsAndComments);
  const statements = batches.flatMap((batch) => batch.split(';').map((part) => part.trim()).filter(Boolean));
  if (!statements.length || statements.some((statement) =>
    !/^(?:SELECT|WITH)\b/i.test(statement) || !/\bSELECT\b/i.test(statement) ||
    NON_SELECT.test(statement) ||
    WORDS.test(statement) || MULTIPART_NAME.test(statement) || /['"\[\]]/.test(statement))) {
    return READ_ONLY;
  }
  return null;
}

export function splitBatches(sqlText) {
  const batches = [];
  let lines = [];
  let quoteEnd = '';
  let commentDepth = 0;
  for (const line of sqlText.split(/\r?\n/)) {
    if (!quoteEnd && !commentDepth && /^\s*GO\s*(?:--.*)?$/i.test(line)) {
      batches.push(lines.join('\n').trim());
      lines = [];
      continue;
    }
    lines.push(line);
    for (let index = 0; index < line.length; index++) {
      const char = line[index];
      const pair = line.slice(index, index + 2);
      if (quoteEnd) {
        if (char === quoteEnd && line[index + 1] === quoteEnd) index++;
        else if (char === quoteEnd) quoteEnd = '';
      } else if (pair === '/*') {
        commentDepth++;
        index++;
      } else if (pair === '*/' && commentDepth) {
        commentDepth--;
        index++;
      } else if (!commentDepth) {
        if (pair === '--') break;
        if (char === "'" || char === '"' || char === '[') quoteEnd = char === '[' ? ']' : char;
      }
    }
  }
  return [...batches, lines.join('\n').trim()].filter(Boolean);
}

export function allowedLocalRequest(origin) {
  if (origin === undefined) return true;
  try {
    const url = new URL(origin);
    return ['http:', 'https:'].includes(url.protocol) && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  } catch {
    return false;
  }
}
