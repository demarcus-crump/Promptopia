'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// Individual floating node
function FloatingNode({
    position,
    color,
    size = 0.15
}: {
    position: [number, number, number];
    color: string;
    size?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);
    const speed = useMemo(() => Math.random() * 0.5 + 0.2, []);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.001;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
            <mesh ref={meshRef} position={position}>
                <sphereGeometry args={[size, 16, 16]} />
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.8}
                />
            </mesh>
        </Float>
    );
}

// Connection line between nodes
function Connection({
    start,
    end,
    color
}: {
    start: [number, number, number];
    end: [number, number, number];
    color: string;
}) {
    const points = useMemo(() => {
        const curve = new THREE.QuadraticBezierCurve3(
            new THREE.Vector3(...start),
            new THREE.Vector3(
                (start[0] + end[0]) / 2,
                (start[1] + end[1]) / 2 + 0.5,
                (start[2] + end[2]) / 2
            ),
            new THREE.Vector3(...end)
        );
        return curve.getPoints(20);
    }, [start, end]);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return geo;
    }, [points]);

    const material = useMemo(() => {
        return new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: 0.3,
        });
    }, [color]);

    const line = useMemo(() => {
        return new THREE.Line(geometry, material);
    }, [geometry, material]);

    return <primitive object={line} />;
}

// Floating particles
function Particles({ count = 200 }: { count?: number }) {
    const particlesRef = useRef<THREE.Points>(null);

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const palette = [
            new THREE.Color('#38bdf8'), // cyan
            new THREE.Color('#a78bfa'), // purple
            new THREE.Color('#6ee7b7'), // mint
            new THREE.Color('#fcd34d'), // gold
        ];

        for (let i = 0; i < count; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

            const color = palette[Math.floor(Math.random() * palette.length)];
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }

        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        return geo;
    }, [count]);

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
            particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
        }
    });

    return (
        <points ref={particlesRef} geometry={geometry}>
            <pointsMaterial
                size={0.03}
                vertexColors
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

// Main 3D scene
function Scene({ scrollY = 0 }: { scrollY?: number }) {
    const groupRef = useRef<THREE.Group>(null);

    // Generate node positions
    const nodes = useMemo(() => {
        const nodeList: Array<{
            position: [number, number, number];
            color: string;
            size: number;
        }> = [];

        const colors = ['#38bdf8', '#a78bfa', '#6ee7b7', '#fcd34d'];

        for (let i = 0; i < 50; i++) {
            nodeList.push({
                position: [
                    (Math.random() - 0.5) * 12,
                    (Math.random() - 0.5) * 8,
                    (Math.random() - 0.5) * 6 - 2,
                ],
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 0.1 + 0.08,
            });
        }

        return nodeList;
    }, []);

    // Generate connections
    const connections = useMemo(() => {
        const conns: Array<{
            start: [number, number, number];
            end: [number, number, number];
            color: string;
        }> = [];

        for (let i = 0; i < 30; i++) {
            const startNode = nodes[Math.floor(Math.random() * nodes.length)];
            const endNode = nodes[Math.floor(Math.random() * nodes.length)];

            if (startNode !== endNode) {
                conns.push({
                    start: startNode.position,
                    end: endNode.position,
                    color: startNode.color,
                });
            }
        }

        return conns;
    }, [nodes]);

    // Parallax effect
    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.position.y = scrollY * 0.002;
            groupRef.current.rotation.x = scrollY * 0.0001;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Ambient lighting */}
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={0.8} color="#38bdf8" />
            <pointLight position={[-10, -10, -10]} intensity={0.4} color="#a78bfa" />

            {/* Stars background */}
            <Stars
                radius={50}
                depth={50}
                count={1000}
                factor={2}
                saturation={0.5}
                fade
                speed={0.5}
            />

            {/* Floating nodes */}
            {nodes.map((node, i) => (
                <FloatingNode
                    key={i}
                    position={node.position}
                    color={node.color}
                    size={node.size}
                />
            ))}

            {/* Connections */}
            {connections.map((conn, i) => (
                <Connection
                    key={i}
                    start={conn.start}
                    end={conn.end}
                    color={conn.color}
                />
            ))}

            {/* Particles */}
            <Particles count={200} />
        </group>
    );
}

// Exported Hero3D component
export default function Hero3D({ scrollY = 0 }: { scrollY?: number }) {
    return (
        <div className="absolute inset-0 w-full h-full">
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60 }}
                style={{ background: 'transparent' }}
                dpr={[1, 2]}
            >
                <Scene scrollY={scrollY} />
            </Canvas>
        </div>
    );
}
