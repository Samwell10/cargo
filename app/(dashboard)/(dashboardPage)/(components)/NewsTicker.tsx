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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prevIndex) => (prevIndex + 1) % newsItems.length);
    }, 3000); // Change news every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[40px] rounded-[16px] border border-[#F1F1F1] dark:border-gray-700 dark:bg-[#1F1F1F] text-white overflow-hidden">
     <AnimatePresence mode='sync'>
        <motion.div
          key={currentNewsIndex}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-lg font-[500] px-4 font-satoshi text-black dark:text-white"
        >
          {newsItems[currentNewsIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};