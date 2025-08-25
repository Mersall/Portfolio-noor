
'use client';

import React, { useRef, useEffect } from 'react';
import { mat4, vec3 } from 'gl-matrix';

// --- Shader and animation constants from the original script ---
const nbr_point = 100000;
const taille_point = "0.5";
const nbr_chelou1 = "mousePos.x*6.0";
const nbr_chelou2 = "mousePos.y*6.0";
const time_addi = 0.03;
const couleur_change = "sin(time), cos(time)";
const couleur_final = 0.4;
// -------------------------------------------------------------

const vertexShaderSource = `
    precision mediump float;

    attribute vec3 position;

    uniform mat4 modelMatrix;
    uniform mat4 viewMatrix;
    uniform mat4 projectionMatrix;
    uniform float time;
    uniform vec2 mousePos;

    varying vec3 vColor;

    void main(){
        vColor = vec3(${couleur_change}, ${couleur_final});
        vec3 pos = position;
        pos.x += 0.5*sin(sin(time) + ${nbr_chelou1}*pos.y);
        pos.y += 0.5*cos(cos(time) + ${nbr_chelou2}*pos.x);
        
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos,1.0);
        gl_PointSize = ${taille_point};
    }
`;

const fragmentShaderSource = `
    precision mediump float;
    varying vec3 vColor;

    void main(){
        gl_FragColor = vec4(vColor, 1.0);
    }
`;


export function HeroWebGL() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const gl = canvas.getContext("webgl2", { antialias: true });
        if (!gl) {
            console.error("WebGL2 not supported");
            return;
        }

        let animationFrameId: number;
        let time = 0.0;
        let mousePos = [0.0, 0.0];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            gl.viewport(0, 0, canvas.width, canvas.height);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mousePos = [e.clientX / 1000, e.clientY / 1000];
        };

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('mousemove', handleMouseMove);
        resizeCanvas();

        gl.clearColor(0.07, 0.07, 0.07, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const SphereGeometry = (pointsNumber: number) => {
            const points = [];
            for (let i = 0; i < pointsNumber; i++) {
                const r = () => Math.random() - 0.5;
                const inputPoints: [number, number, number] = [r(), r(), r()];
                const outputPoints = vec3.create();
                vec3.normalize(outputPoints, inputPoints);
                points.push(...outputPoints);
            }
            return points;
        };

        const vertexData = SphereGeometry(nbr_point);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertexData), gl.STATIC_DRAW);

        const vertexShader = gl.createShader(gl.VERTEX_SHADER)!;
        gl.shaderSource(vertexShader, vertexShaderSource);
        gl.compileShader(vertexShader);

        const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER)!;
        gl.shaderSource(fragmentShader, fragmentShaderSource);
        gl.compileShader(fragmentShader);

        const program = gl.createProgram()!;
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);

        const positionLocation = gl.getAttribLocation(program, "position");
        gl.enableVertexAttribArray(positionLocation);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);

        gl.useProgram(program);
        gl.enable(gl.DEPTH_TEST);

        const uniformLocations = {
            modelMatrix: gl.getUniformLocation(program, "modelMatrix"),
            viewMatrix: gl.getUniformLocation(program, "viewMatrix"),
            projectionMatrix: gl.getUniformLocation(program, "projectionMatrix"),
            time: gl.getUniformLocation(program, "time"),
            mousePos: gl.getUniformLocation(program, "mousePos")
        };

        const modelMatrix = mat4.create();
        const viewMatrix = mat4.create();
        const projectionMatrix = mat4.create();

        mat4.perspective(projectionMatrix, (75 * Math.PI) / 180, canvas.width / canvas.height, 0.0001, 10000);
        mat4.lookAt(viewMatrix, [0, 0, 2], [0, 0, 0], [0, 1, 0]);
        mat4.scale(modelMatrix, modelMatrix, [0.8, 0.8, 0.8]);

        function animate() {
            gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

            mat4.rotateX(modelMatrix, modelMatrix, 0.001);
            mat4.rotateY(modelMatrix, modelMatrix, 0.001);

            gl.uniformMatrix4fv(uniformLocations.modelMatrix, false, modelMatrix);
            gl.uniformMatrix4fv(uniformLocations.viewMatrix, false, viewMatrix);
            gl.uniformMatrix4fv(uniformLocations.projectionMatrix, false, projectionMatrix);
            gl.uniform1f(uniformLocations.time, time);
            gl.uniform2f(uniformLocations.mousePos, mousePos[0], mousePos[1]);
            
            gl.drawArrays(gl.POINTS, 0, vertexData.length / 3);

            time += time_addi;
            animationFrameId = requestAnimationFrame(animate);
        }

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animationFrameId);
            gl.deleteProgram(program);
            gl.deleteShader(vertexShader);
            gl.deleteShader(fragmentShader);
            gl.deleteBuffer(buffer);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}
