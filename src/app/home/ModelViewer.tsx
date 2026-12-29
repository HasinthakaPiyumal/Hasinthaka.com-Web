'use client';

import React, { Suspense, useEffect, useRef, useState, RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import type { Group } from 'three';
import Model from '@/components/model';
import Robo from '@/components/Robo';

type PageRef = RefObject<HTMLDivElement | null>;

/** The avatar is decoration: if WebGL or an asset fails, show the page without it. */
class SceneBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}

/** Moves the robot up with the page as the user scrolls. */
function ScrollingRobo({ pageRef }: { pageRef: PageRef }) {
    const group = useRef<Group>(null);
    useFrame(() => {
        if (group.current) group.current.position.y = (pageRef.current?.scrollTop ?? 0) / window.innerHeight;
    });
    return (
        <group ref={group}>
            <Robo scale={0.05} position={[-0.2, -0.2, 0]} />
        </group>
    );
}

/** Mounted together with the models, so the first frames it sees already contain them. */
function ReadySignal({ onReady }: { onReady: () => void }) {
    const frames = useRef(0);
    useFrame(() => {
        if (++frames.current === 3) onReady();
    });
    return null;
}

const ModelViewer = ({ pageRef, onReady }: { pageRef: PageRef; onReady: () => void }) => {
    const [visible, setVisible] = useState(true);

    // Stop rendering once the avatar has been scrolled away
    useEffect(() => {
        const page = pageRef.current;
        if (!page) return;
        const update = () => setVisible(page.scrollTop <= window.innerHeight * 1.2);
        update();
        page.addEventListener('scroll', update, { passive: true });
        return () => page.removeEventListener('scroll', update);
    }, [pageRef]);

    return (
        <SceneBoundary>
            <Canvas
                className="z-0 w-full pointer-events-none"
                frameloop={visible ? 'always' : 'never'}
                camera={{ position: [0, 0, 1.2], fov: 45 }}
            >
                <ambientLight intensity={1} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <Suspense fallback={null}>
                    <Model pageRef={pageRef} scale={0.3} position={[0, -0.3, 0]} />
                    <ScrollingRobo pageRef={pageRef} />
                    {/* drei's "night" preset, self-hosted (Poly Haven "dikhololo_night", CC0) */}
                    <Environment files="/models/night.hdr" />
                    <ReadySignal onReady={onReady} />
                </Suspense>
            </Canvas>
        </SceneBoundary>
    );
};

export default ModelViewer;
