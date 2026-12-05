 
"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Sparkles,
  Stars,
  Text,
} from "@react-three/drei";

type Discovery = {
  title: string;
  message: string;
};

function Flower({
  position,
  colour,
  onDiscover,
  scale = 1,
}: {
  position: [number, number, number];
  colour: string;
  onDiscover: () => void;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale} onClick={onDiscover}>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.7, 8]} />
        <meshStandardMaterial color="#668b72" />
      </mesh>

      <mesh position={[0.13, 0.24, 0]} rotation={[0, 0, -0.5]}>
        <sphereGeometry args={[0.13, 12, 10]} />
        <meshStandardMaterial color="#79a987" />
      </mesh>

      {Array.from({ length: 6 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 6) * Math.PI * 2) * 0.17,
            0.72,
            Math.sin((i / 6) * Math.PI * 2) * 0.17,
          ]}
        >
          <sphereGeometry args={[0.13, 12, 12]} />
          <meshStandardMaterial
            color={colour}
            emissive={colour}
            emissiveIntensity={0.16}
          />
        </mesh>
      ))}

      <mesh position={[0, 0.72, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#f6dca0" />
      </mesh>
    </group>
  );
}

function Lily({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 1.1, 8]} />
        <meshStandardMaterial color="#678b77" />
      </mesh>

      {Array.from({ length: 7 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 7) * Math.PI * 2) * 0.2,
            1.15 + (i % 2) * 0.04,
            Math.sin((i / 7) * Math.PI * 2) * 0.2,
          ]}
          rotation={[0, 0, (i % 2 ? 1 : -1) * 0.15]}
        >
          <sphereGeometry args={[0.14, 14, 12]} />
          <meshStandardMaterial
            color="#f1e9ed"
            emissive="#d8b5d1"
            emissiveIntensity={0.18}
          />
        </mesh>
      ))}

      <mesh position={[0, 1.18, 0]}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#e9c77e" />
      </mesh>
    </group>
  );
}

function Tree({
  position,
  scale = 1,
  onDiscover,
}: {
  position: [number, number, number];
  scale?: number;
  onDiscover: () => void;
}) {
  return (
    <group position={position} scale={scale} onClick={onDiscover}>
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 2.2, 8]} />
        <meshStandardMaterial color="#48384b" />
      </mesh>

      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[1.05, 18, 16]} />
        <meshStandardMaterial
          color="#435b67"
          roughness={1}
          emissive="#273e55"
          emissiveIntensity={0.35}
        />
      </mesh>

      <mesh position={[-0.55, 2.85, 0.2]}>
        <sphereGeometry args={[0.65, 16, 14]} />
        <meshStandardMaterial color="#5e667e" />
      </mesh>

      <mesh position={[0.55, 2.9, -0.1]}>
        <sphereGeometry args={[0.62, 16, 14]} />
        <meshStandardMaterial color="#62506e" />
      </mesh>
    </group>
  );
}

function Mushroom({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh position={[0, 0.23, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.45, 12]} />
        <meshStandardMaterial color="#e9d7c6" />
      </mesh>

      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial color="#c98d9f" />
      </mesh>

      <mesh position={[0, 0.69, 0]}>
        <sphereGeometry args={[0.07, 10, 10]} />
        <meshStandardMaterial color="#fff0df" />
      </mesh>
    </group>
  );
}

function Bunny({
  position,
  rotation = 0,
  onDiscover,
}: {
  position: [number, number, number];
  rotation?: number;
  onDiscover: () => void;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]} onClick={onDiscover}>
      <mesh position={[0, 0.32, 0]}>
        <sphereGeometry args={[0.38, 18, 16]} />
        <meshStandardMaterial color="#eee7e7" roughness={0.85} />
      </mesh>

      <mesh position={[0, 0.72, 0.12]}>
        <sphereGeometry args={[0.27, 18, 16]} />
        <meshStandardMaterial color="#f6eeee" />
      </mesh>

      <mesh position={[-0.12, 1.08, 0.1]} rotation={[0, 0, -0.12]}>
        <capsuleGeometry args={[0.085, 0.42, 6, 10]} />
        <meshStandardMaterial color="#f2e7e9" />
      </mesh>

      <mesh position={[0.12, 1.08, 0.1]} rotation={[0, 0, 0.12]}>
        <capsuleGeometry args={[0.085, 0.42, 6, 10]} />
        <meshStandardMaterial color="#f2e7e9" />
      </mesh>

      <mesh position={[-0.09, 0.76, 0.36]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#30283c" />
      </mesh>

      <mesh position={[0.09, 0.76, 0.36]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#30283c" />
      </mesh>

      <mesh position={[0, 0.66, 0.38]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="#cf879e" />
      </mesh>
    </group>
  );
}

function Cottage({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2.5, 1.8, 1.8]} />
        <meshStandardMaterial color="#8a718b" />
      </mesh>

      <mesh position={[0, 2.15, 0]}>
        <coneGeometry args={[1.9, 1.35, 4]} />
        <meshStandardMaterial color="#45344f" />
      </mesh>

      <mesh position={[0, 0.65, 0.93]}>
        <boxGeometry args={[0.52, 1.1, 0.08]} />
        <meshStandardMaterial color="#49354d" />
      </mesh>

      <mesh position={[-0.75, 1.25, 0.94]}>
        <boxGeometry args={[0.4, 0.48, 0.08]} />
        <meshStandardMaterial
          color="#f7cda5"
          emissive="#f7b879"
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh position={[0.75, 1.25, 0.94]}>
        <boxGeometry args={[0.4, 0.48, 0.08]} />
        <meshStandardMaterial
          color="#f7cda5"
          emissive="#f7b879"
          emissiveIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

function WishingTree({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.25, 0.4, 3.6, 10]} />
        <meshStandardMaterial color="#554052" />
      </mesh>

      <mesh position={[0, 3.6, 0]}>
        <sphereGeometry args={[1.5, 20, 18]} />
        <meshStandardMaterial
          color="#655477"
          emissive="#9d7ac2"
          emissiveIntensity={0.35}
        />
      </mesh>

      {Array.from({ length: 12 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 12) * Math.PI * 2) * 1.25,
            3.2 + (i % 3) * 0.45,
            Math.sin((i / 12) * Math.PI * 2) * 1.25,
        ]}
        >
          <sphereGeometry args={[0.1, 10, 10]} />
          <meshStandardMaterial
            color="#f0c8e8"
            emissive="#eaaee8"
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function Pond({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[2.7, 48]} />
        <meshStandardMaterial
          color="#294e68"
          metalness={0.5}
          roughness={0.2}
          emissive="#21445b"
          emissiveIntensity={0.5}
        />
      </mesh>

      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[2.65, 0.08, 8, 48]} />
        <meshStandardMaterial color="#9a9ac1" emissive="#7776a8" emissiveIntensity={0.5} />
      </mesh>

      {[-1.1, 0.9, 1.4].map((x, i) => (
        <mesh key={i} position={[x, 0.15, i * 0.55 - 0.7]}>
          <circleGeometry args={[0.35, 20]} />
          <meshStandardMaterial color="#709a89" side={2} />
        </mesh>
      ))}
    </group>
  );
}

function Fountain({
  position,
  onDiscover,
}: {
  position: [number, number, number];
  onDiscover: () => void;
}) {
  return (
    <group position={position} onClick={onDiscover}>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.5, 24]} />
        <meshStandardMaterial color="#9d91b5" />
      </mesh>

      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.55, 0.75, 0.65, 24]} />
        <meshStandardMaterial color="#c2b2c8" />
      </mesh>

      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.2, 14, 14]} />
        <meshStandardMaterial color="#c4e5ef" emissive="#7fc9df" emissiveIntensity={1.5} />
      </mesh>

      <mesh position={[0, 1.75, 0]}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial color="#bde9f2" emissive="#7fc9df" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

function ShootingStars() {
  return (
    <>
      {[-8, -3, 2, 7].map((x, i) => (
        <Float key={i} speed={0.5 + i * 0.15} floatIntensity={0.5}>
          <mesh position={[x, 8 + (i % 2), -8]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#f5d9ef" />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function GardenScene({
  onDiscover,
}: {
  onDiscover: (item: Discovery) => void;
}) {
  const discover = (title: string, message: string) => () =>
    onDiscover({ title, message });

  return (
    <>
      <color attach="background" args={["#101329"]} />
      <fog attach="fog" args={["#101329", 20, 65]} />

      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 10, 5]} intensity={1.5} color="#d8c9ed" />
      <pointLight position={[-8, 7, -4]} intensity={35} color="#9d7bc9" distance={25} />
      <pointLight position={[9, 5, 5]} intensity={25} color="#d98db8" distance={22} />

      <Stars radius={75} depth={45} count={1800} factor={3} fade speed={0.5} />
      <Sparkles count={180} scale={[34, 13, 30]} size={2.2} speed={0.3} color="#f5d8f0" />
      <ShootingStars />

      {/* Moon */}
      <Float speed={0.5} floatIntensity={0.25}>
        <group position={[0, 10, -18]}>
          <mesh>
            <sphereGeometry args={[2.1, 32, 32]} />
            <meshStandardMaterial
              color="#e9e0ed"
              emissive="#c6b3e0"
              emissiveIntensity={1.1}
            />
          </mesh>
          <pointLight intensity={35} distance={35} color="#cbb8e8" />
        </group>
      </Float>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
        <planeGeometry args={[65, 65]} />
        <meshStandardMaterial color="#182d35" roughness={1} />
      </mesh>

      {/* Winding path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 5]}>
        <planeGeometry args={[3.4, 23]} />
        <meshStandardMaterial color="#75647c" roughness={1} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.7, -0.035, 5]}>
        <planeGeometry args={[0.12, 23]} />
        <meshStandardMaterial color="#d2b9cc" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.7, -0.035, 5]}>
        <planeGeometry args={[0.12, 23]} />
        <meshStandardMaterial color="#d2b9cc" />
      </mesh>

      {/* Distant trees */}
      <Tree position={[-13, 0, -9]} scale={1.5} onDiscover={discover("A quiet place", "Even in a big world, I hope we always find little places where everything feels peaceful.")} />
      <Tree position={[13, 0, -10]} scale={1.35} onDiscover={discover("Our little escape", "A little reminder that we deserve softness, laughter and peaceful days.")} />
      <Tree position={[-15, 0, 5]} scale={1.05} onDiscover={discover("Growing together", "May we keep growing, learning and becoming gentler with each other.")} />
      <Tree position={[15, 0, 5]} scale={1.2} onDiscover={discover("A thousand tomorrows", "There are still so many beautiful little things waiting to be discovered.")} />

      {/* Wishing tree */}
      <WishingTree
        position={[-8, 0, -10]}
        onDiscover={discover("The wishing tree", "If I could make one wish, it would be for a future filled with peace, joy, growth and genuine happiness for us both.")}
      />

      {/* Cottage */}
      <Cottage
        position={[8, 0, -11]}
        onDiscover={discover("Our little cottage", "A tiny imaginary home where the lights are always warm, the flowers are always blooming and there's always room for two.")}
      />

      {/* Pond */}
      <Pond
        position={[9, 0, 2]}
        onDiscover={discover("The moon pond", "May life give us more quiet moments, soft evenings and reasons to smile.")}
      />

      {/* Fountain */}
      <Fountain
        position={[-5, 0, 1]}
        onDiscover={discover("The wishing fountain", "Make a little wish. You deserve good things, even the ones you haven't imagined yet.")}
      />

      {/* Lilies */}
      <Lily position={[-10, 0, 2]} onDiscover={discover("A lily for you", "I remembered that you love lilies, so I planted some in our little world. ♡")} />
      <Lily position={[5, 0, -5]} onDiscover={discover("Soft as a lily", "I hope you never forget how worthy you are of tenderness and care.")} />
      <Lily position={[12, 0, 9]} onDiscover={discover("A little flower", "For all the little things about you that make you special to me.")} />

      {/* Flowers spread around the whole garden */}
      {[
        [-13, 0, -2], [-11, 0, 8], [-7, 0, 10], [-3, 0, -9],
        [1, 0, -12], [4, 0, 10], [7, 0, 7], [13, 0, -3],
        [14, 0, 11], [-15, 0, -12], [0, 0, 12], [-5, 0, -5],
        [5, 0, -2], [-9, 0, 5], [11, 0, -7], [2, 0, 4],
      ].map((position, i) => (
        <Flower
          key={i}
          position={position as [number, number, number]}
          colour={["#d9a8ce", "#a9a1dc", "#f0d3b5", "#e8e0ed"][i % 4]}
          scale={0.75 + (i % 3) * 0.15}
          onDiscover={discover("A little flower", "A little reminder that beautiful things can bloom even after difficult seasons.")}
        />
      ))}

      {/* Mushrooms */}
      <Mushroom position={[-12, 0, 11]} onDiscover={discover("The tiny mushroom home", "A little corner for tiny things, silly laughter and happy memories.")} />
      <Mushroom position={[12, 0, -12]} onDiscover={discover("A secret mushroom", "You found another little secret. There are always more things to discover.")} />
      <Mushroom position={[-3, 0, 12]} onDiscover={discover("A tiny surprise", "I hope life keeps surprising you with lovely things.")} />

      {/* Bunny nook */}
      <group position={[-9, 0, 8]}>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[2.2, 2.4, 0.16, 32]} />
          <meshStandardMaterial color="#39404c" />
        </mesh>

        <Bunny
          position={[-0.75, 0.12, 0]}
          rotation={0.25}
          onDiscover={discover("Our little bunny", "Two little bunnies in their own corner of the world. Just being silly and keeping each other company. ♡")}
        />

        <Bunny
          position={[0.85, 0.12, 0.15]}
          rotation={-0.2}
          onDiscover={discover("The other bunny", "A tiny bunny reminder that love can be playful, gentle and full of laughter.")}
        />

        <Text
          position={[0, 2.0, 0]}
          fontSize={0.32}
          color="#f5dce9"
          anchorX="center"
        >
          our bunny nook ♡
        </Text>
      </group>

      {/* Little lanterns along the path */}
      {[-8, -4, 0, 4, 8].map((z, i) => (
        <group key={i} position={[i % 2 === 0 ? -2.25 : 2.25, 0, z]}>
          <mesh position={[0, 0.65, 0]}>
            <sphereGeometry args={[0.16, 12, 12]} />
            <meshStandardMaterial
              color="#f4d7a2"
              emissive="#f4bd77"
              emissiveIntensity={2}
            />
          </mesh>
          <pointLight position={[0, 0.65, 0]} intensity={1.2} distance={3} color="#f5c98f" />
        </group>
      ))}
    </>
  );
}

export default function LilyGarden() {
  const [discovery, setDiscovery] = useState<Discovery | null>(null);
  const [discovered, setDiscovered] = useState<string[]>([]);

  const handleDiscover = (item: Discovery) => {
    setDiscovery(item);
    setDiscovered((current) =>
      current.includes(item.title) ? current : [...current, item.title]
    );
  };

  return (
    <section className="fixed inset-0 z-10 overflow-hidden bg-[#101329]">
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 12, 29], fov: 48 }}
          dpr={[1, 1.7]}
          gl={{ antialias: true }}
        >
          <GardenScene onDiscover={handleDiscover} />

          <OrbitControls
            enablePan={false}
            minDistance={19}
            maxDistance={38}
            maxPolarAngle={Math.PI / 2.05}
            minPolarAngle={0.55}
            target={[0, 2, 0]}
          />
        </Canvas>
      </div>

      <div className="pointer-events-none absolute left-0 right-0 top-20 z-10 px-5 text-center">
        <p className="mb-2 text-[9px] uppercase tracking-[0.5em] text-pink-200/70">
          a place for little discoveries
        </p>

        <h1 className="font-serif text-4xl font-light italic text-[#f4eaf5] drop-shadow-lg md:text-6xl">
          The secret garden
        </h1>

        <p className="mt-3 text-xs tracking-wide text-purple-100/75">
          wander slowly, little bunny. there are things waiting for you.
        </p>

        <p className="mt-3 text-[10px] tracking-widest text-pink-200/70">
          {discovered.length} little discoveries found ♡
        </p>
      </div>

      <div className="pointer-events-none absolute bottom-24 left-0 right-0 z-10 text-center">
        <p className="text-[9px] uppercase tracking-[0.3em] text-purple-100/55">
          drag to look around · tap the little wonders
        </p>
      </div>

      {discovery && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#080b18]/65 p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-[2rem] border border-pink-100/20 bg-gradient-to-br from-[#30243e] to-[#17182d] p-8 text-center shadow-2xl">
            <button
              onClick={() => setDiscovery(null)}
              className="absolute right-5 top-4 text-xl text-pink-100/70 transition hover:text-white"
              aria-label="Close discovery"
            >
              ×
            </button>

            <p className="mb-5 text-2xl text-pink-200">✧ ♡ ✧</p>

            <h2 className="font-serif text-3xl italic text-pink-100">
              {discovery.title}
            </h2>

            <p className="mt-5 font-serif text-lg leading-8 text-purple-50/90">
              {discovery.message}
            </p>

            <button
              onClick={() => setDiscovery(null)}
              className="mt-8 rounded-full border border-pink-200/30 px-7 py-3 text-[10px] uppercase tracking-[0.25em] text-pink-100 transition hover:bg-pink-100/10"
            >
              back to wandering ♡
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
