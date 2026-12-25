'use client';
import {useState} from 'react';
export function FavoriteButton({id}:{id:string}){
 const [favorite,setFavorite]=useState(false);
 return <button type="button" aria-pressed={favorite} onClick={()=>setFavorite(v=>!v)}>
   {favorite?'Retirer':'Ajouter'} {id} aux favoris
 </button>;
}
