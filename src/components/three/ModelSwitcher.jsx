import { PresentationControls } from '@react-three/drei';
import React, { useRef } from 'react'
import Macbookmodel16 from '../models/Macbook-16';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'
import Macbookmodel14 from '../models/Macbook-14';

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;

const fadeMeshes = (group, opacity) => {
    if (!group) return

    group.traverse((child) => {
        if (child.isMesh) {
            child.material.transparent = true;
            gsap.to(child.material, { opacity, duration: ANIMATION_DURATION })
        }
    })
}

const moveGroup = ((group, x) => {
    if (!group) return;

    gsap.to(group.position, { x, duration: ANIMATION_DURATION })

})
function ModelSwitcher({ scale, ismobile }) {
    const SCALE_LARGE_DESKTOP = 0.08;
    const SCALE_LARGE_MOBILE = 0.05;

    const smallmacbookRef = useRef()
    const largemacbookRef = useRef()

    const showLargeMacbook = scale === SCALE_LARGE_DESKTOP || scale === SCALE_LARGE_MOBILE;

    useGSAP(() => {
        if (showLargeMacbook) {
            moveGroup(smallmacbookRef.current, -OFFSET_DISTANCE);
            moveGroup(largemacbookRef.current, 0)

            fadeMeshes(smallmacbookRef.current, 0)
            fadeMeshes(largemacbookRef.current, 1)
        } else {
            moveGroup(smallmacbookRef.current, 0);
            moveGroup(largemacbookRef.current, OFFSET_DISTANCE)

            fadeMeshes(smallmacbookRef.current, 1)
            fadeMeshes(largemacbookRef.current, 0)
        }

    }, [scale])

    const controlsConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        // polar:[-Math.PI,Math.PI],
        azimuth: [-Infinity, Infinity],
        config: { mass: 1, tension: 0, friction: 26 },
    }

    return (
        <>
            <PresentationControls {...controlsConfig}>
                <group ref={largemacbookRef}>
                    <Macbookmodel16 scale={ismobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>
            <PresentationControls {...controlsConfig}>
                <group ref={smallmacbookRef}>
                    <Macbookmodel14 scale={ismobile ? 0.03 : 0.06} />
                </group>
            </PresentationControls>
        </>
    )
}

export default ModelSwitcher

