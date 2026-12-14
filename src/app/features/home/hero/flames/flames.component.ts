import {afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, viewChild} from '@angular/core';
import {FLAMES_RESOLUTION_SCALE} from './flames.config';
import {FLAMES_FRAGMENT_SHADER, FLAMES_VERTEX_SHADER} from './flames.shaders';

@Component({
  selector: 'app-flames',
  templateUrl: './flames.component.html',
  styleUrl: './flames.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
  },
})
export class FlamesComponent {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);

  private frameId = 0;
  private visible = false;

  constructor() {
    afterNextRender(() => this.start());
  }

  private start() {
    const canvas = this.canvas().nativeElement;
    const gl = canvas.getContext('webgl', {premultipliedAlpha: true, antialias: false});
    const program = gl && this.createProgram(gl);
    if (!gl || !program) {
      return;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    // two triangles covering the whole canvas
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, 'resolution');
    const time = gl.getUniformLocation(program, 'time');

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * FLAMES_RESOLUTION_SCALE));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * FLAMES_RESOLUTION_SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolution, canvas.width, canvas.height);
    };
    const draw = (milliseconds: number) => {
      gl.uniform1f(time, milliseconds / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = (milliseconds: number) => {
      draw(milliseconds);
      this.frameId = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(this.frameId);
      if (reducedMotion) {
        draw(0);
      } else if (this.visible && !document.hidden) {
        this.frameId = requestAnimationFrame(loop);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      update();
    });
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      update();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', update);

    this.destroyRef.onDestroy(() => {
      cancelAnimationFrame(this.frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', update);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    });
  }

  private createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, FLAMES_VERTEX_SHADER], [gl.FRAGMENT_SHADER, FLAMES_FRAGMENT_SHADER]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
  }
}
