'use client'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useAnimations, useGLTF } from '@react-three/drei'
import { useFrame, useGraph } from '@react-three/fiber'
import { SkeletonUtils } from 'three-stdlib'
import { Group, LoopOnce, MathUtils, Mesh, SkinnedMesh } from 'three'

const file = '/models/avatar.glb'

interface ModelProps {
    scale?: number | [number, number, number];
    position?: [number, number, number];
    rotation?: [number, number, number];
    pageRef: React.RefObject<HTMLDivElement | null>;
}

enum AnimationNames {
    Waving = 'waving',
    Jumping = 'jumping',
    Sitting = 'sitting',
}

const animationFor = (scrollTop: number) => {
    if (scrollTop <= 0) return AnimationNames.Waving
    return scrollTop < window.innerHeight - 10 ? AnimationNames.Jumping : AnimationNames.Sitting
}

const Model = ({ pageRef, ...props }: ModelProps) => {
    const group = useRef<Group>(null)
    const { scene, animations } = useGLTF(file)
    const clone = useMemo(() => SkeletonUtils.clone(scene), [scene])
    const { nodes, materials } = useGraph(clone)
    const { actions } = useAnimations(animations, group)
    const [animation, setAnimation] = useState<AnimationNames>(() => animationFor(pageRef.current?.scrollTop ?? 0))

    useEffect(() => {
        const action = actions[animation]
        if (!action) return
        action.reset().fadeIn(0.5)
        if (animation === AnimationNames.Jumping) action.setEffectiveTimeScale(1.5)
        if (animation === AnimationNames.Sitting) {
            action.setLoop(LoopOnce, 1)
            action.clampWhenFinished = true // hold the final frame
        }
        action.play()
        return () => {
            action.fadeOut(0.2)
        }
    }, [animation, actions])

    // Turn slightly to the side while sitting
    useFrame((_, delta) => {
        if (!group.current || animation === AnimationNames.Jumping) return
        const target = animation === AnimationNames.Sitting ? Math.PI / 5 : 0
        group.current.rotation.y = MathUtils.damp(group.current.rotation.y, target, 30, delta)
    })

    useEffect(() => {
        const page = pageRef.current
        if (!page) return
        const handleScroll = () => setAnimation(animationFor(page.scrollTop))
        page.addEventListener('scroll', handleScroll, { passive: true })
        return () => page.removeEventListener('scroll', handleScroll)
    }, [pageRef])

    return (
        <group ref={group} {...props} dispose={null}>
            <group>
                <primitive object={nodes.Hips} />
                <skinnedMesh geometry={(nodes.avaturn_body as Mesh).geometry} material={materials.avaturn_body_material} skeleton={(nodes.avaturn_body as SkinnedMesh).skeleton} />
                <skinnedMesh geometry={(nodes.avaturn_glasses_0 as Mesh).geometry} material={materials.avaturn_glasses_0_material} skeleton={(nodes.avaturn_glasses_0 as SkinnedMesh).skeleton} />
                <skinnedMesh geometry={(nodes.avaturn_glasses_1 as Mesh).geometry} material={materials.avaturn_glasses_1_material} skeleton={(nodes.avaturn_glasses_1 as SkinnedMesh).skeleton} />
                <skinnedMesh geometry={(nodes.avaturn_hair_0 as Mesh).geometry} material={materials.avaturn_hair_0_material} skeleton={(nodes.avaturn_hair_0 as SkinnedMesh).skeleton} />
                <skinnedMesh geometry={(nodes.avaturn_shoes_0 as Mesh).geometry} material={materials.avaturn_shoes_0_material} skeleton={(nodes.avaturn_shoes_0 as SkinnedMesh).skeleton} />
                <skinnedMesh geometry={(nodes.avaturn_look_0 as Mesh).geometry} material={materials.avaturn_look_0_material} skeleton={(nodes.avaturn_look_0 as SkinnedMesh).skeleton} />
            </group>
        </group>
    )
}

useGLTF.preload(file)

export default Model
