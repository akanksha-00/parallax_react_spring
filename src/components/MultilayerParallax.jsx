import { useScroll, useTransform, motion } from "framer-motion";
import React, { useRef } from "react";

const MultilayerParallax = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const moveCloud = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      ref={ref}
      className="w-full h-screen overflow-hidden relative grid place-items-center"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(/background.png)`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}
      />
      <motion.div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: `url(/clouds.png)`,
          backgroundSize: "cover",
          backgroundPosition: "centre",
          moveCloud,
        }}
      />
      <div
        className="absolute inset-0 z-13"
        style={{
          backgroundImage: `url(/birds.png)`,
          backgroundSize: "cover",
          backgroundPosition: "centre",
        }}
      />
      <div
        className="absolute inset-0 z-10"
        style={{
          backgroundImage: `url(/bottom1.png)`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}
      />
      <div
        className="absolute inset-0 z-15"
        style={{
          backgroundImage: `url(/bottom2.png)`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}
      />
      <div
        className="absolute inset-0 z-20"
        style={{
          backgroundImage: `url(/bottom3.png)`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}
      />
      <div
        className="absolute inset-0 z-20"
        style={{
          backgroundImage: `url(/bottom4.png)`,
          backgroundSize: "cover",
          backgroundPosition: "bottom",
        }}
      />
    </div>
  );
};

export default MultilayerParallax;
