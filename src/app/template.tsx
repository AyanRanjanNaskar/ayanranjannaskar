"use client";

import { animatePageIn } from "@/utils/animation";
import { useEffect } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        animatePageIn();
    }, []);
	return <div>
        <div 
        id="banner-1"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-0 w-1/13"/>
        <div 
        id="banner-2"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-1/13 w-1/13"/>
        <div 
        id="banner-3"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-2/13 w-1/13"/>
        <div 
        id="banner-4"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-3/13 w-1/13"/>
        <div 
        id="banner-5"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-4/13 w-1/13"/>
        <div 
        id="banner-6"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-5/13 w-1/13"/>
        <div 
        id="banner-7"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-6/13 w-1/13"/>
        <div 
        id="banner-8"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-7/13 w-1/13"/>
        <div 
        id="banner-9"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-8/13 w-1/13"/>
        <div 
        id="banner-10"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-9/13 w-1/13"/>
        <div 
        id="banner-11"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-10/13 w-1/13"/>
        <div 
        id="banner-12"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-11/13 w-1/13"/>
        <div 
        id="banner-13"
        className="min-h-screen bg-neutral-950 z-10 fixed top-0 left-12/13 w-1/13"/>
        {children}
        </div>;
}
