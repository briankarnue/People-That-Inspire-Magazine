import React from 'react';

export const CardSkeleton = () => (
  <div className="animate-pulse flex flex-col h-full bg-white border border-gray-100 rounded-sm">
    <div className="bg-gray-200 aspect-[4/3] w-full"></div>
    <div className="p-6 space-y-4 flex-1">
      <div className="flex justify-between">
        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
        <div className="h-3 bg-gray-200 rounded w-1/4"></div>
      </div>
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      </div>
      <div className="pt-4 border-t border-gray-100 mt-4 flex justify-between items-center">
         <div className="h-3 bg-gray-200 rounded w-1/3"></div>
         <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
      </div>
    </div>
  </div>
);

export const DetailSkeleton = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-32 mb-6"></div>
    <div className="w-full h-[60vh] bg-gray-200 rounded-sm mb-12"></div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-3 space-y-8">
        <div className="h-48 bg-gray-200 rounded-lg"></div>
        <div className="h-24 bg-gray-200 rounded-lg"></div>
      </div>
      <div className="lg:col-span-9 space-y-6">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="h-10 bg-gray-200 rounded w-3/4 mb-8"></div>
        <div className="h-32 bg-gray-200 rounded-lg mb-8"></div>
        <div className="space-y-4">
           {[1,2,3,4,5,6,7,8].map(i => (
             <div key={i} className="h-4 bg-gray-200 rounded w-full"></div>
           ))}
        </div>
      </div>
    </div>
  </div>
);

export const VideoSkeleton = () => (
    <div className="animate-pulse">
        <div className="aspect-video bg-gray-200 rounded-sm mb-4"></div>
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
);

export const EventSkeleton = () => (
    <div className="animate-pulse bg-white border-l-4 border-gray-200 shadow-sm flex flex-col md:flex-row h-full">
        <div className="md:w-2/5 h-64 md:h-auto bg-gray-200"></div>
        <div className="p-8 md:w-3/5 flex flex-col justify-center space-y-4">
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
            <div className="flex justify-between mt-auto pt-4">
                 <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                 <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
        </div>
    </div>
);
