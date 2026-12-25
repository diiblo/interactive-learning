import React from 'react';
export class ErrorBoundary extends React.Component<React.PropsWithChildren,{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?
  <section role="alert" className="card error"><p>Cette section ne peut pas être affichée.</p>
    <button onClick={()=>this.setState({failed:false})}>Réessayer</button></section>
  :this.props.children;
 }
}
