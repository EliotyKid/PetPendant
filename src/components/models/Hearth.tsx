"use client";

import { forwardRef, ComponentPropsWithoutRef, useMemo, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { Group, MeshStandardMaterial } from "three";

interface CustomModelProps extends ComponentPropsWithoutRef<"group"> {
  materialType?: string; // 'gold' | 'silver' | 'rose'
}

const Hearth = forwardRef<Group, CustomModelProps>(({ materialType, ...props }, ref) => {
  const { nodes, materials } = useGLTF("/models/Heart.glb") as any;

  const baseMaterial = materials.Gold || Object.values(materials)[0];

  const customMaterial = useMemo(() => {
    if (!baseMaterial) return null;
    const mat = baseMaterial.clone() as MeshStandardMaterial;
    return mat;
  }, [baseMaterial]);

  useEffect(() => {
      if (!customMaterial) return;
  
      if (materialType === 'rose') {
        // ROSE GOLD
        customMaterial.color.set('#e78be0'); 
        
      } else if (materialType === 'silver') {
        // SILVER (PRATA)
        // Usamos um cinza muito claro. O aspecto metálico vem da propriedade 'metalness' que já existe no material.
        customMaterial.color.set('#ECECEC');
        
      } else {
        // GOLD (PADRÃO)
        // Restaura a cor original do material base
        if (baseMaterial) {
           customMaterial.color.copy((baseMaterial as MeshStandardMaterial).color);
        }
      }
      
      customMaterial.needsUpdate = true;
    }, [materialType, customMaterial, baseMaterial]);

  return (
    <group ref={ref} {...props} dispose={null}>
      <group scale={0.1}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Plane.geometry}
          material={customMaterial || baseMaterial}
          position={[0, 0, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 8, 8]}
        />
      </group>
    </group>
  );
});

Hearth.displayName = "Hearth";

export default Hearth;

useGLTF.preload("/models/Heart.glb");
