import React from "react";
import { Parallax, ParallaxLayer } from "@react-spring/parallax";
import { div } from "framer-motion/client";

const ParallaxMountain = () => {
  return (
    <div className="bg-black">
      <Parallax
        pages={1.67}
        style={{ top: 0, left: 0 }}
        className="relative bg-black"
      >
        <ParallaxLayer offset={0} speed={0.1}>
          <div
            className="absolute inset-0 z-0 fixed"
            style={{
              backgroundImage: `url(/background.png)`,
              backgroundSize: "cover",
              backgroundPosition: "bottom",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.25}>
          <div
            className="absolute inset-0 z-10 fixed"
            style={{
              backgroundImage: `url(/clouds.png)`,
              backgroundSize: "cover",
              backgroundPosition: "centre",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.3}>
          <div
            className="absolute inset-0 z-13 fixed"
            style={{
              backgroundImage: `url(/birds.png)`,
              backgroundSize: "cover",
              backgroundPosition: "centre",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.4}>
          <div
            className="absolute inset-0 z-14 fixed"
            style={{
              backgroundImage: `url(/bottom1.png)`,
              backgroundSize: "cover",
              backgroundPosition: "bottom",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.5}>
          <div
            className="absolute inset-0 z-16 fixed"
            style={{
              backgroundImage: `url(/bottom2.png)`,
              backgroundSize: "cover",
              backgroundPosition: "bottom",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.6}>
          <div
            className="absolute inset-0 z-20 fixed"
            style={{
              backgroundImage: `url(/bottom3.png)`,
              backgroundSize: "cover",
              backgroundPosition: "bottom",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.7}>
          <div
            className="absolute inset-0 z-22 fixed"
            style={{
              backgroundImage: `url(/bottom4.png)`,
              backgroundSize: "cover",
              backgroundPosition: "top",
            }}
          />
        </ParallaxLayer>
        <ParallaxLayer offset={0.999} speed={0.7}>
          <div className="w-full bg-black">
            <div className="max-w-lg space-y-4 mx-auto py-24 text-neutral-300">
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ipsam
                quae earum nobis quasi repellat. Amet facere nulla dolorum
                accusantium sit dolores odio excepturi facilis laboriosam
                officiis dolorem, nobis reprehenderit molestiae.
              </p>
            </div>
          </div>
        </ParallaxLayer>
      </Parallax>
    </div>
  );
};

export default ParallaxMountain;
