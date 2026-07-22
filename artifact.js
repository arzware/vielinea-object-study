const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = document.querySelector('#artifact-stage');
const mount = document.querySelector('#artifact-canvas');

if (stage && mount && !prefersReducedMotion && innerWidth >= 700) {
  const boot = async () => {
    try {
      const THREE = await import('./assets/three.module.min.js');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
      camera.position.set(0, .15, 8.2);

      const hemisphere = new THREE.HemisphereLight(0xfff3df, 0x261329, 2.7);
      scene.add(hemisphere);
      const keyLight = new THREE.DirectionalLight(0xffdfb3, 5.2);
      keyLight.position.set(4.5, 5.5, 7);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xcaa7dc, 2.1);
      fillLight.position.set(-5, 1.5, 4);
      scene.add(fillLight);
      const rimLight = new THREE.PointLight(0xd0a457, 18, 18, 2);
      rimLight.position.set(2.5, -1, 4.5);
      scene.add(rimLight);

      const renderer = new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.15 : 1.6));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      mount.appendChild(renderer.domElement);

      const root = new THREE.Group();
      root.position.set(.35, .45, 0);
      root.scale.setScalar(.82);
      scene.add(root);

      const linen = new THREE.MeshPhysicalMaterial({color:0xe7d5bb,roughness:.34,metalness:.08,clearcoat:.28,clearcoatRoughness:.55,side:THREE.DoubleSide});
      const plum = new THREE.MeshPhysicalMaterial({color:0x592260,roughness:.27,metalness:.15,clearcoat:.65,clearcoatRoughness:.22});
      const gold = new THREE.MeshPhysicalMaterial({color:0xcaa66c,roughness:.2,metalness:.86,clearcoat:.72,clearcoatRoughness:.12});
      const stone = new THREE.MeshStandardMaterial({color:0x9b8a80,roughness:.76,metalness:.06});
      const glass = new THREE.MeshPhysicalMaterial({color:0xf1dfe7,roughness:.08,metalness:0,transmission:.78,thickness:1.2,ior:1.45,transparent:true,opacity:.78});

      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.25,2.45,.28,72),stone);
      base.position.y = -2.06;
      base.scale.z = .72;
      root.add(base);
      const baseRing = new THREE.Mesh(new THREE.TorusGeometry(1.86,.028,10,90),gold);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = -1.9;
      baseRing.scale.y = .72;
      root.add(baseRing);

      const modes = {};
      const silhouette = new THREE.Group();
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.04,.3,190,24,2,3),linen);
      knot.scale.set(.95,1.34,.58);
      knot.rotation.set(.18,.5,.34);
      silhouette.add(knot);
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.48,.035,12,100),gold);
      halo.rotation.set(1.15,.15,-.42);
      halo.position.set(.15,.1,-.45);
      silhouette.add(halo);
      const softOrb = new THREE.Mesh(new THREE.SphereGeometry(.44,48,48),glass);
      softOrb.position.set(-1.18,-.7,.52);
      silhouette.add(softOrb);
      modes.silhouette = silhouette;

      const object = new THREE.Group();
      const shape = new THREE.Shape();
      const w=2.35,h=1.55,r=.28;
      shape.moveTo(-w/2+r,-h/2);shape.lineTo(w/2-r,-h/2);shape.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);shape.lineTo(w/2,h/2-r);shape.quadraticCurveTo(w/2,h/2,w/2-r,h/2);shape.lineTo(-w/2+r,h/2);shape.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);shape.lineTo(-w/2,-h/2+r);shape.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);
      const bodyGeometry = new THREE.ExtrudeGeometry(shape,{depth:.66,bevelEnabled:true,bevelSegments:6,steps:1,bevelSize:.11,bevelThickness:.11});
      bodyGeometry.center();
      const bagBody = new THREE.Mesh(bodyGeometry,plum);
      bagBody.position.y = -.18;
      bagBody.rotation.y = -.24;
      object.add(bagBody);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(.72,.09,18,72,Math.PI),linen);
      handle.position.set(0,.86,-.03);
      handle.rotation.z = 0;
      object.add(handle);
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(.34,.2,.12),gold);
      clasp.position.set(0,.08,.47);
      clasp.rotation.y = -.24;
      object.add(clasp);
      const objectHalo = new THREE.Mesh(new THREE.TorusGeometry(1.58,.025,10,100),gold);
      objectHalo.rotation.set(.95,.4,.2);
      objectHalo.position.z = -.72;
      object.add(objectHalo);
      modes.object = object;

      const ornament = new THREE.Group();
      const centralGlass = new THREE.Mesh(new THREE.IcosahedronGeometry(.82,4),glass);
      centralGlass.scale.set(.82,1.12,.82);
      ornament.add(centralGlass);
      [[1.25,.08,.3,.4],[.9,.055,-.6,.3],[1.58,.025,.95,-.3]].forEach(([radius,tube,rx,rz],index) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(radius,tube,18,100),index===1?linen:gold);
        ring.rotation.set(rx,index*.32,rz);
        ornament.add(ring);
      });
      const pendant = new THREE.Mesh(new THREE.SphereGeometry(.17,32,32),plum);
      pendant.position.set(.95,-.85,.35);
      ornament.add(pendant);
      const chain = new THREE.Mesh(new THREE.TorusGeometry(1.05,.018,8,110,Math.PI*1.35),gold);
      chain.rotation.set(0,0,.65);
      chain.position.set(-.1,.2,.15);
      ornament.add(chain);
      modes.ornament = ornament;

      Object.values(modes).forEach(group => { group.visible=false; root.add(group); });
      let activeMode = document.querySelector('[data-artifact][aria-pressed="true"]')?.dataset.artifact || 'silhouette';
      let activeGroup = modes[activeMode];
      activeGroup.visible = true;
      let enterProgress = 1;
      let paused = document.querySelector('#motion-toggle')?.getAttribute('aria-pressed') === 'true';
      let visible = true;
      let needsRender = true;
      let pointerX = 0, pointerY = 0;

      const setMode = mode => {
        if (!modes[mode] || mode === activeMode) return;
        activeGroup.visible = false;
        activeMode = mode;
        activeGroup = modes[mode];
        activeGroup.visible = true;
        activeGroup.scale.setScalar(.58);
        activeGroup.rotation.set(.2,-.55,.12);
        enterProgress = 0;
        needsRender = true;
      };
      addEventListener('artifact:mode', event => setMode(event.detail.mode));
      addEventListener('artifact:pause', event => { paused=event.detail.paused; needsRender=true; });

      const pointerMove = event => {
        const rect = stage.getBoundingClientRect();
        pointerX = ((event.clientX-rect.left)/rect.width-.5)*.42;
        pointerY = ((event.clientY-rect.top)/rect.height-.5)*.25;
        needsRender = true;
      };
      if (matchMedia('(pointer:fine)').matches) stage.addEventListener('pointermove',pointerMove,{passive:true});

      const resize = () => {
        const rect = mount.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        renderer.setSize(rect.width,rect.height,false);
        camera.aspect = rect.width/rect.height;
        camera.updateProjectionMatrix();
        needsRender=true;
      };
      resize();
      new ResizeObserver(resize).observe(mount);
      new IntersectionObserver(entries => { visible=entries[0].isIntersecting; needsRender=true; },{threshold:.02}).observe(stage);
      renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();stage.classList.remove('webgl-ready')});
      stage.classList.add('webgl-ready');

      const clock = new THREE.Clock();
      const animate = () => {
        requestAnimationFrame(animate);
        if (!visible) return;
        const delta = Math.min(clock.getDelta(),.05);
        if (!paused) {
          root.rotation.y += ((pointerX)-root.rotation.y)*delta*2.1;
          root.rotation.x += ((-pointerY)-root.rotation.x)*delta*2.1;
          activeGroup.rotation.y += delta*.24;
          activeGroup.position.y = Math.sin(performance.now()*.00075)*.075;
          needsRender=true;
        }
        if (enterProgress<1) {
          enterProgress=Math.min(1,enterProgress+delta*2.4);
          const eased=1-Math.pow(1-enterProgress,3);
          activeGroup.scale.setScalar(.58+.42*eased);
          activeGroup.rotation.x*=.92;
          activeGroup.rotation.z*=.92;
          needsRender=true;
        }
        if (needsRender) { renderer.render(scene,camera); needsRender=false; }
      };
      animate();
    } catch (error) {
      console.warn('WebGL artifact fallback active.', error);
      stage.classList.remove('webgl-ready');
    }
  };
  let booted = false;
  const activate = () => {
    if (booted) return;
    booted = true;
    boot();
  };
  const controls = document.querySelector('.artifact-controls');
  stage.addEventListener('pointerenter', activate, {once:true, passive:true});
  stage.addEventListener('pointerdown', activate, {once:true, passive:true});
  controls?.addEventListener('pointerdown', activate, {once:true, passive:true});
  controls?.addEventListener('focusin', activate, {once:true});
}
