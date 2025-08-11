"use client"

import {UserButton} from '@clerk/nextjs';

export function UserProfile(){
    return(
       <div className='fixed top-4 right-4'>
            <UserButton/>
       </div> 
    )
}