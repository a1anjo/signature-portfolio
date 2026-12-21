'use client'
import {createContext,useContext} from 'react'
import {defaults} from './cms-data'
const CMSContext=createContext(defaults)
export function CMSProvider({value,children}){return <CMSContext.Provider value={value}>{children}</CMSContext.Provider>}
export function useCMS(){return useContext(CMSContext)}
