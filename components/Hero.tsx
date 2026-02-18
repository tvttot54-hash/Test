"use client";

import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Facebook, Instagram, Play, SkipForward, SkipBack, Pause, MoreHorizontal } from "lucide-react";

export default function Hero() {
    return (
        <div className="flex flex-col lg:flex-row items-center justify-between px-6 md:px-12 py-12 max-w-7xl mx-auto w-full min-h-[calc(100vh-80px)] overflow-hidden relative">

            {/* Left Content */}
            <div className="flex-1 flex flex-col gap-6 z-10 max-w-xl text-center lg:text-left items-center lg:items-start">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-black">
                    Chea <br />
                    Haruno
                </h1>

                <div className="space-y-4">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
                        Hii! ผมโลหม๋าเอง~
                    </h2>
                    <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                        เรียกว่า เชียร์ ก็ได้น้า <br />
                        ช่วงนี้ไม่ค่อยเเอคทีฟ งานเยอะงับ
                    </p>
                </div>

                <div className="pt-4">
                    <Button className="bg-white text-black hover:bg-gray-50 border border-gray-100 rounded-full px-8 py-6 text-lg font-medium shadow-none hover:shadow-lg transition-all hover:scale-105">
                        Art collection
                    </Button>
                </div>

                <div className="flex gap-6 mt-8 sm:mt-12 text-gray-400">
                    <a href="https://x.com/Chea_H4runo" target="_blank" rel="noopener noreferrer">
                        <Twitter className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                    </a>
                    <Linkedin className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                    <a href="https://www.facebook.com/Chea.Haruno/" target="_blank" rel="noopener noreferrer">
                        <Facebook className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                    </a>
                    <a href="https://www.instagram.com/chea.h4runo/" target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-5 h-5 hover:text-black cursor-pointer transition-colors" />
                    </a>
                </div>
            </div>

            {/* Right Content - 3D Mockups */}
            {/* Added scale customization for responsive: hidden on very small screens or scaled down */}
            <div className="flex-1 w-full h-[400px] sm:h-[500px] lg:h-[600px] relative mt-16 lg:mt-0 perspective-[2000px] flex items-center justify-center lg:block">

                {/* Container for cards to manage scaling on smaller screens */}
                <div className="relative w-full h-full max-w-[500px] lg:max-w-none transform scale-75 sm:scale-90 lg:scale-100 origin-center lg:origin-top-right">

                    {/* Card 1: Music Player */}
                    <div className="absolute top-0 right-0 lg:top-10 lg:right-0 w-64 sm:w-72 bg-white rounded-3xl p-6 shadow-2xl shadow-purple-500/10 transform rotate-y-[-12deg] rotate-x-[5deg] translate-z-10 hover:translate-z-20 transition-all duration-500 z-30 ring-1 ring-gray-100">
                        <div className="w-full aspect-square bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg relative">
                                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-500 rounded-full opacity-10"></div>
                                <Play className="w-8 h-8 text-pink-500 ml-1 fill-pink-500" />
                            </div>
                        </div>
                        <div className="h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full w-3/4 mb-6"></div>
                        <div className="flex justify-between text-gray-300">
                            <SkipBack className="w-6 h-6 hover:text-gray-500 transition-colors" />
                            <Pause className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors" />
                            <SkipForward className="w-6 h-6 hover:text-gray-500 transition-colors" />
                        </div>
                    </div>

                    {/* Card 2: Region Selection */}
                    <div className="absolute top-10 right-[180px] sm:right-[200px] lg:top-20 lg:right-[220px] w-56 sm:w-64 bg-white rounded-3xl p-5 shadow-xl shadow-blue-500/5 transform rotate-y-[-8deg] rotate-x-[8deg] translate-z-0 z-20 opacity-90 scale-95 ring-1 ring-gray-100">
                        <div className="text-black font-bold mb-4">Choose Your Region</div>
                        <div className="space-y-3">
                            <div className="bg-gradient-to-r from-purple-400 to-pink-500 text-white p-3 rounded-xl text-sm font-medium shadow-lg shadow-pink-500/20">Europe</div>
                            <div className="text-gray-400 text-sm px-3 hover:bg-gray-50 rounded-lg py-1 cursor-pointer">America</div>
                            <div className="text-gray-400 text-sm px-3 hover:bg-gray-50 rounded-lg py-1 cursor-pointer">Asia Pacific</div>
                        </div>
                    </div>

                    {/* Card 3: Task List */}
                    <div className="absolute bottom-20 right-[250px] sm:right-[300px] lg:right-[350px] w-52 sm:w-60 bg-white rounded-3xl p-5 shadow-xl shadow-purple-500/5 transform rotate-y-[-5deg] rotate-x-[12deg] translate-y-10 z-10 opacity-80 scale-90 ring-1 ring-gray-100">
                        <div className="flex items-center gap-3 mb-4 bg-gray-50 p-3 rounded-xl">
                            <div className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-blue-400 font-bold">+</div>
                            <div className="text-xs text-black font-bold">Assign New Tasks</div>
                        </div>
                        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                            <div className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-blue-400 font-bold">+</div>
                            <div className="text-xs text-black font-bold">Assign New Tasks</div>
                        </div>
                    </div>

                    {/* Card 4: Stats/Calendar */}
                    <div className="absolute bottom-0 right-10 sm:right-[40px] lg:bottom-0 lg:right-[80px] w-56 sm:w-64 bg-white rounded-3xl p-5 shadow-2xl shadow-purple-900/10 transform rotate-y-[-10deg] rotate-x-[2deg] translate-z-30 hover:translate-y-[-10px] transition-all duration-500 z-40 ring-1 ring-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <div className="text-black font-bold">Today's Task</div>
                            <MoreHorizontal className="text-gray-300 cursor-pointer hover:text-gray-500" />
                        </div>
                        <div className="flex gap-4 mb-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-black">20</div>
                                <div className="text-[10px] text-gray-400 uppercase">Nov</div>
                            </div>
                            <div className="flex-1 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl p-3 text-white text-xs shadow-md">
                                10:00 Zoom Meeting
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-black">25</div>
                                <div className="text-[10px] text-gray-400 uppercase">Nov</div>
                            </div>
                            <div className="flex-1 bg-pink-500 rounded-xl p-3 text-white text-xs shadow-md">
                                2:00 Landing Page Project
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            {/* Background Gradients for Atmosphere (Lighter) */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-pink-200/30 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        </div >
    );
}
