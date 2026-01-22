"use client";

import { forwardRef, ComponentPropsWithoutRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

type CoinProps = ComponentPropsWithoutRef<"group">;

const Coin = forwardRef<Group, CoinProps>((props, ref) => {
  const { nodes, materials } = useGLTF("/models/gold_coin.glb") as any;

  return (
    <group ref={ref} {...props} dispose={null}>
      <group scale={0.1}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.pCylinder1_lambert1_0.geometry}
          material={materials.lambert1}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14.994, 0.87, 14.994]}
        />
      </group>
    </group>
  );
});

Coin.displayName = "Coin";

export default Coin;

useGLTF.preload("/models/gold_coin.glb");
