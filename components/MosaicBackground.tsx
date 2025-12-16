"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MosaicBackground() {
    const [columns, setColumns] = useState(0);
    const [rows, setRows] = useState(0);

    useEffect(() => {
        // Calculate columns and rows based on window size for a grid effect
        const calculateGrid = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const size = 50; // Size of each tile
            setColumns(Math.ceil(w / size));
            setRows(Math.ceil(h / size));
        };

        calculateGrid();
        window.addEventListener("resize", calculateGrid);
        return () => window.removeEventListener("resize", calculateGrid);
    }, []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <div
                className="grid w-full h-full"
                style={{
                    gridTemplateColumns: `repeat(${columns}, 1fr)`,
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                }}
            >
                {Array.from({ length: columns * rows }).map((_, i) => (
                    <MosaicTile key={i} />
                ))}
            </div>
        </div>
    );
}

function MosaicTile() {
    return (
        <motion.div
            whileHover={{
                opacity: 0.8,
                scale: 0.9,
                backgroundColor: "rgba(255, 165, 0, 0.3)", // Goldish orange
                transition: { duration: 0.1 },
            }}
            initial={{ opacity: 0.05, scale: 1 }}
            animate={{ opacity: 0.05 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="border-[0.5px] border-white/5 w-full h-full pointer-events-auto"
        />
    );
}
