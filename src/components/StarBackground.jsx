import React, { memo, useEffect, useState } from "react";

// star:{ id, size, x, y, opacity, animationDuration}
// meteor:{id , size ,x ,y , delay, animationDuration}
function StarBackground() {
        const [stars, setStars] = useState([]);
        const [meteors, setMeteors] = useState([]);

        const generateStars = () => {
                const numberOfStars = Math.floor((window.innerWidth * window.innerHeight) / 8000);

                const newStars = [];

                for (let i = 0; i < numberOfStars; i++) {
                        const size = Math.random() * 3 + 1;
                        const x = Math.random() * 100;
                        const y = Math.random() * 100;
                        const opacity = Math.random() * 0.5 + 0.5;
                        const animationDuration = Math.random() * 4 + 2;

                        newStars.push({
                                id: i,
                                size,
                                x,
                                y,
                                opacity,
                                animationDuration,
                        });
                }
                setStars(newStars);
        };

        const generateMeteors = () => {
                const numberOfMeteors = Math.floor((window.innerWidth * window.innerHeight) / 120000);
                const newMeteors = [];

                for (let i = 0; i < numberOfMeteors; i++) {
                        const size = Math.random() * 2 + 1;
                        const x = Math.random() * 70;
                        const y = Math.random() * 30;
                        const delay = Math.random() * 15;
                        const animationDuration = Math.random() * 3 + 2;

                        newMeteors.push({
                                id: i,
                                size,
                                x,
                                y,
                                delay,
                                animationDuration,
                        });
                }
                setMeteors(newMeteors);
        };

        useEffect(() => {
                generateStars();
                generateMeteors();

                const handleResize = () => {
                        generateStars();
                        generateMeteors();
                };

                window.addEventListener("resize", handleResize);

                return () => {
                        window.removeEventListener("resize", handleResize);
                };
        }, []);

        return (
                <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-0 dark:opacity-100 transition-opacity duration-700">
                        {stars.map((star) => {
                                return (
                                        <div
                                                key={star.id}
                                                className="star animate-pulse-subtle"
                                                style={{
                                                        width: `${star.size}px`,
                                                        height: `${star.size}px`,
                                                        left: `${star.x}%`,
                                                        top: `${star.y}%`,
                                                        opacity: star.opacity,
                                                        animationDuration: `${star.animationDuration}s`,
                                                }}
                                        ></div>
                                );
                        })}
                        {meteors.map((meteor) => {
                                return (
                                        <div
                                                key={meteor.id}
                                                className="meteor animate-meteor"
                                                style={{
                                                        width: `${meteor.size * 20}px`,
                                                        height: `${meteor.size * 1.5}px`,
                                                        left: `${meteor.x}%`,
                                                        top: `${meteor.y}%`,
                                                        animationDelay: meteor.delay,
                                                        animationDuration: `${meteor.animationDuration}s`,
                                                }}
                                        ></div>
                                );
                        })}
                </div>
        );
}

export default memo(StarBackground);
