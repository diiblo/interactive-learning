import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api } from '../api/client';
import { useQueryClient } from '@tanstack/react-query';
import type { User } from '../types';

type AuthState = {user:User|null;loading:boolean;login:(email:string,password:string)=>Promise<void>;logout:()=>Promise<void>};
const AuthContext = createContext<AuthState|null>(null);
export function AuthProvider({children}:{children:ReactNode}) {
  const queryClient = useQueryClient();
  const [user,setUser] = useState<User|null>(null);
  const [loading,setLoading] = useState(true);
  useEffect(()=>{let active=true;api.me().then(({user})=>{if(active)setUser(user);}).catch(()=>{if(active)setUser(null);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[]);
  const value = useMemo<AuthState>(()=>({user,loading,
    async login(email,password){const result=await api.login(email,password);queryClient.clear();setUser(result.user);},
    async logout(){await api.logout();queryClient.clear();setUser(null);}
  }),[user,loading,queryClient]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const context=useContext(AuthContext);if(!context)throw new Error('AuthProvider manquant');return context; }
