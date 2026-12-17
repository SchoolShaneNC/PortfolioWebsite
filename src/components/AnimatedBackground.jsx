
import "./AnimatedBackground.css";

function AnimatedBackground()
{
    return (
        <div className="animated-background" aria-hidden="true">

            <svg
                className="metaball-svg"
                viewBox="0 0 1440 4000"
                preserveAspectRatio="none"
            >
                <defs>
                    <filter
                        id="metaball-filter"
                        x="-60%"
                        y="-60%"
                        width="220%"
                        height="220%"
                        colorInterpolationFilters="sRGB"
                    >
                        <feGaussianBlur
                            in="SourceGraphic"
                            stdDeviation="80"
                            result="blur"
                        />

                        <feColorMatrix
                            in="blur"
                            type="matrix"
                            values="
                                1 0 0 0 0
                                0 1 0 0 0
                                0 0 1 0 0
                                0 0 0 18 -6
                            "
                        />
                    </filter>

                    <radialGradient id="lava-yellow">
                        <stop offset="0%" stopColor="#FDE047" />
                        <stop offset="25%" stopColor="#FACC15" />
                        <stop offset="55%" stopColor="#F59E0B" />
                        <stop offset="82%" stopColor="#EA580C" />
                        <stop offset="100%" stopColor="#B91C1C" />
                    </radialGradient>

                    <radialGradient id="lava-orange">
                        <stop offset="0%" stopColor="#FACC15" />
                        <stop offset="30%" stopColor="#F59E0B" />
                        <stop offset="65%" stopColor="#EA580C" />
                        <stop offset="100%" stopColor="#991B1B" />
                    </radialGradient>

                    <radialGradient id="lava-red">
                        <stop offset="0%" stopColor="#F59E0B" />
                        <stop offset="35%" stopColor="#EA580C" />
                        <stop offset="70%" stopColor="#B91C1C" />
                        <stop offset="100%" stopColor="#7F1D1D" />
                    </radialGradient>
                </defs>

                <g className="metaball-group" filter="url(#metaball-filter)">

                    {/* Top anchors */}
                    <ellipse className="metaball metaball-one" cx="200" cy="250" rx="180" ry="300" fill="url(#lava-yellow)" />

                    <ellipse className="metaball metaball-two" cx="1120" cy="450" rx="170" ry="275" fill="url(#lava-orange)" />

                    {/* Travelling shapes */}
                    <ellipse className="metaball metaball-three" cx="650" cy="950" rx="215" ry="340" fill="url(#lava-red)" />

                    <ellipse className="metaball metaball-four" cx="300" cy="1450" rx="175" ry="300" fill="url(#lava-orange)" />

                    <ellipse className="metaball metaball-five" cx="1100" cy="2300" rx="200" ry="325" fill="url(#lava-yellow)" />

                    <ellipse className="metaball metaball-six" cx="650" cy="2850" rx="165" ry="275" fill="url(#lava-orange)" />

                    {/* Bottom anchors */}
                    <ellipse className="metaball metaball-seven" cx="250" cy="3500" rx="250" ry="390" fill="url(#lava-red)" />
                    
                    <ellipse className="metaball metaball-eight" cx="1150" cy="3650" rx="195" ry="315" fill="url(#lava-yellow)" />

                    {/* Smaller connecting shapes */}
                    <ellipse className="metaball metaball-nine" cx="650" cy="3000" rx="130" ry="220" fill="url(#lava-orange)" />

                    <ellipse className="metaball metaball-ten" cx="500" cy="3500" rx="105" ry="170" fill="url(#lava-red)" />

                    {/* Large travelling shape */}
                    <ellipse className="metaball metaball-eleven" cx="850" cy="800" rx="280" ry="400" fill="url(#lava-yellow)" />
                    <ellipse className="metaball metaball-twelve" cx="850" cy="3450" rx="280" ry="440" fill="url(#lava-orange)" />
                </g>
            </svg>

        </div>
    );
}

export default AnimatedBackground;
