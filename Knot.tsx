import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";
function Shape() {
	const mesh = useRef<Mesh>(null);
	useFrame(({ pointer }, dt) => {
		if (mesh.current) {
			mesh.current.rotation.y += dt * 0.28;
			mesh.current.rotation.x +=
				(pointer.y * 0.7 - mesh.current.rotation.x) * 0.08;
			mesh.current.rotation.z = pointer.x * 0.45;
		}
	});
	return (
		<Float speed={1.4} floatIntensity={0.4}>
			<mesh ref={mesh}>
				<torusKnotGeometry args={[1, 0.33, 120, 20]} />
				<meshStandardMaterial
					color="#7640ff"
					metalness={0.4}
					roughness={0.22}
				/>
			</mesh>
		</Float>
	);
}
export default function Knot() {
	return (
		<Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.4], fov: 44 }}>
			<ambientLight intensity={1.1} />
			<directionalLight position={[2, 4, 3]} intensity={4} />
			<pointLight position={[-3, -1, 2]} color="#39daff" intensity={36} />
			<Shape />
		</Canvas>
	);
}
