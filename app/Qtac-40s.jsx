'use client';
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export default function Model({ reel, delivery, foam, ...props }) {
  // Using the direct raw GitHub content link to avoid security blocks!
  const { nodes, materials } = useGLTF('https://raw.githubusercontent.com/karl381/qtac-models/main/qtac-40s-3.glb')
  
  return (
    <group {...props} dispose={null}>
      <group position={[0, -2.38, 0]} rotation={[Math.PI / 2, 0, 3.107]} scale={0.004}>
        <mesh castShadow receiveShadow geometry={nodes['40S6952'].geometry} material={nodes['40S6952'].material} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_1'].geometry} material={materials['Material.013']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_2'].geometry} material={materials['Material.014']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_3'].geometry} material={materials['Material.003']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_4'].geometry} material={materials['Material.007']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_5'].geometry} material={materials['Material.002']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_6'].geometry} material={materials['Material.001']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_7'].geometry} material={materials.Material} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_8'].geometry} material={materials['Material.011']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_9'].geometry} material={materials['Material.010']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_10'].geometry} material={materials['Material.006']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_11'].geometry} material={materials['Material.005']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_12'].geometry} material={materials['Material.016']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_13'].geometry} material={materials['Material.008']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_14'].geometry} material={materials['Material.017']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_15'].geometry} material={materials['Material.018']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_16'].geometry} material={materials['Material.004']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_17'].geometry} material={materials['Material.056']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_18'].geometry} material={materials['Material.054']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_19'].geometry} material={materials['Material.055']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_20'].geometry} material={materials['Material.024']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_21'].geometry} material={materials['Material.053']} />
        <mesh castShadow receiveShadow geometry={nodes['40S6952_22'].geometry} material={materials['Material.052']} />
      </group>
    </group>
  )
}