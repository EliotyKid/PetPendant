"use client";

import { forwardRef, ComponentPropsWithoutRef, useEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { Group, MeshStandardMaterial } from "three";

interface CustomModelProps extends ComponentPropsWithoutRef<"group"> {
  materialType?: string; // 'gold' | 'silver' | 'rose'
}

const Rectangle = forwardRef<Group, CustomModelProps>(({ materialType, ...props }, ref) => {
  const { nodes, materials } = useGLTF("/models/Rectangle.glb") as any;

  // 1. Identificamos o material base (Gold)
  // Se o nome no seu GLB for diferente, ajuste aqui (ex: materials['Material.001'])
  const baseMaterial = materials.Gold || Object.values(materials)[0];

  // 2. Clonamos o material para poder mudar a cor sem afetar o cache global
  const customMaterial = useMemo(() => {
    if (!baseMaterial) return null;
    const mat = baseMaterial.clone() as MeshStandardMaterial;
    return mat;
  }, [baseMaterial]);

  // 3. Efeito para aplicar a cor baseada na prop materialType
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
          geometry={nodes.Circle.geometry} // Verifique se o nome é 'Circle' mesmo
          material={customMaterial || baseMaterial} // Usa o custom, ou o base como fallback
          position={[0.001, 1.457, 0.076]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[13, 13, 13]}
        />
      </group>
    </group>
  );
});

Rectangle.displayName = "Rectangle";

export default Rectangle;

useGLTF.preload("/models/Rectangle.glb");