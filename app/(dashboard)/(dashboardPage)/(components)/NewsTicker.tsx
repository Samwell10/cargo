"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ChevronRight,
  Plane,
  Sailboat,
  TrendingDown,
  TrendingUp,
  TruckIcon,
} from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useGetNewsQuery } from "@/redux/appData";

interface Stats {
  air_freight: number;
  sea_freight: number;
  road_freight: number;
  active_contracts: number;
  completed_contracts: number;
}

const newsItems: string[] = [
  "🚢 Global shipping rates have surged by 12% this month.",
  "📦 Freight agents now have a new bonus structure in effect.",
  "✈️ Air freight demand rises due to increased e-commerce sales.",
  "🚛 Road freight companies report supply chain improvements.",
  "🌊 Major sea freight delays expected due to weather conditions.",
];

export const NewsTicker: React.FC = () => {
  const [currentNewsIndex, setCurrentNewsIndex] = useState<number>(0);
  const {
      data: news,
      isLoading,
      isError,
    } = useGetNewsQuery(undefined);
    console.log("this is news", news)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prevIndex) => (prevIndex + 1) % newsItems.length);
    }, 20000); // Change news every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[60px] p- rounded-[16px] bg-secondary border border-[#F1F1F1] flex items-center dark:border-gray-700 dark:bg-[#1F1F1F] text-white overflow-hidden">
     <AnimatePresence mode='sync'>
        <motion.div
          key={currentNewsIndex}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="font-[500] px-4 font-satoshi text-black flex items-center gap-5 dark:text-white"
        >
          <img
            className="w-8 h-8 rounded-full"
            src={news?.data[currentNewsIndex].image}
          ></img>
          <div>
            <h2 className="text-[14px] font-[500] font-satoshi text-black dark:text-white">
              {news?.data[currentNewsIndex].content
              .split(" ")
              .slice(0, 20)
              .join(" ")}{news?.data[currentNewsIndex].content.split(" ").length > 20 && "...."}
            </h2>
            {/* <p className="text-[10px] font-satoshi text-black dark:text-white">
              {news?.data[currentNewsIndex].content}
            </p> */}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};