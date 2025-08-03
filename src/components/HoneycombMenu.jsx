import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

function Hexagon({ position, color = '#00ffff', onClick, label }) {
  const mesh = useRef();
  useFrame(() => {
    mesh.current.rotation.y += 0.002;
  });

  return (
    <mesh
      ref={mesh}
      position={position}
      onClick={onClick}
      onPointerOver={() => mesh.current.material.color.set('#ffffff')}
      onPointerOut={() => mesh.current.material.color.set(color)}
    >
      <cylinderGeometry args={[1, 1, 0.2, 6]} />
      <meshStandardMaterial color={color} transparent opacity={0.85} />
    </mesh>
  );
}

function generateHoneycomb(radius = 2, rows = 5, cols = 5) {
  const hexagons = [];
  const hexWidth = radius * 1.75;
  const hexHeight = radius * Math.sqrt(3);

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * hexWidth + (row % 2 === 0 ? 0 : hexWidth / 2);
      const y = row * (hexHeight * 0.5);
      hexagons.push({
        position: [x - (cols * hexWidth) / 2, y - (rows * hexHeight) / 2, 0],
        label: `Cell-${row}-${col}`
      });
    }
  }
  return hexagons;
}

export default function HoneycombMenu() {
  const cells = generateHoneycomb(1.2, 4, 5);

  const handleHexClick = (label) => {
    console.log(`Clicked: ${label}`);
  };

  return (
    <group>
      {cells.map((cell, i) => (
        <Hexagon
          key={i}
          position={cell.position}
          label={cell.label}
          onClick={() => handleHexClick(cell.label)}
        />
      ))}
    </group>
  );
}