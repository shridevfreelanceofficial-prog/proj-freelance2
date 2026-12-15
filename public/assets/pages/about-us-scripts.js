try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( function () {
    var link = document.querySelector('.dropdowntitlle a');
    var originalHref = link.getAttribute('href');

    function updateLink() {
        if (window.innerWidth <= 768) {
            link.setAttribute('href', '#');
        } else {
            link.setAttribute('href', originalHref);
        }
    }

    updateLink();
    window.addEventListener('resize', updateLink);
});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

             // Mobile image click → trigger desktop submit
             $(".mobile_btn img").on("click", function(e) {
                 e.preventDefault();

                 $(".explore-lottie-submit").trigger("click");
             });

         });
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( function () {
    const mobileBtn = document.querySelector(".mobile_btn img");
    const form = document.getElementById("footerEnquiryForm");

    if (mobileBtn) {
        mobileBtn?.addEventListener("click", function () {
            form.submit();
        });
    }
});
} catch(e) { console.warn('Page script err:', e); }
try {
$(".knowMore").click(function() {

    $(".knowmoremodal").addClass('showmodal')

    $(".knowmorebg").addClass('showbg')

})

$(".knowmorebg").click(function() {

    $(".knowmoremodal").removeClass('showmodal')

    $(this).removeClass('showbg')

})

$(".noteTitle").click(function() {

    $('.knowmoremodalInner').toggleClass("upwards")

})

$(".knowmoremodalInner .closebtn").click(function() {

    $(".knowmoremodal").removeClass('showmodal')

    $(".knowmorebg").removeClass('showbg')

})
} catch(e) { console.warn('Page script err:', e); }
try {
var thumbSwiper = new Swiper(".videothumb", {

    direction: 'vertical',

    slidesPerView: 2,

    spaceBetween: 10,

    // freeMode: true,

    // watchSlidesProgress: true,

    loop: false, // Enable loop

    grid: {

        // rows: 2,

        fill: 'column',

    },

});



var mainSwiper = new Swiper(".videoslider", {

    direction: 'vertical',

    spaceBetween: 10,

    loop: false,

    navigation: {

        nextEl: ".videoslider-next",

        prevEl: ".videoslider-prev",

    },

    thumbs: {

        swiper: thumbSwiper,

    },

});
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {



    const modal = document.getElementById('customModal');

    if (!modal) return;



    const openBtn = document.getElementById('openModal');

    const closeBtn = document.querySelector('.closeModal');



    const modalContent = document.querySelector('.modal-content-new');

    const modalBody = document.querySelector('.modal-body-new');



    let scrollY = 0;



    /* -------------------------

       FIX: WHEEL HANDLER

    -------------------------- */

    function docWheelHandler(e) {



        // If scrolling outside modal-body → BLOCK GSAP scroll

        if (!modalBody.contains(e.target)) {

            e.preventDefault();

            return;

        }



        const delta = e.deltaY;

        const atTop = modalBody.scrollTop <= 0;

        const atBottom =

            modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight - 1;



        // Prevent modal overscroll → stops page scroll

        if ((atTop && delta < 0) || (atBottom && delta > 0)) {

            e.preventDefault();

        }

    }



    /* -------------------------

       FIX: TOUCH HANDLER

    -------------------------- */

    let touchStartY = 0;



    function modalTouchStart(e) {

        if (e.touches.length === 1) {

            touchStartY = e.touches[0].clientY;

        }

    }



    function modalTouchMove(e) {



        if (!modalBody.contains(e.target)) {

            e.preventDefault(); // BLOCK background scrolling

            return;

        }



        const curY = e.touches[0].clientY;

        const deltaY = curY - touchStartY;

        touchStartY = curY;



        const atTop = modalBody.scrollTop <= 0;

        const atBottom =

            modalBody.scrollTop + modalBody.clientHeight >= modalBody.scrollHeight - 1;



        // prevent bounce overscroll

        if ((atTop && deltaY > 0) || (atBottom && deltaY < 0)) {

            e.preventDefault();

        }

    }



    /* -------------------------

       OPEN MODAL

    -------------------------- */

    function openModal(e) {

        if (e) e.preventDefault();



        scrollY = window.scrollY;

        document.body.classList.add('modal-open');

        document.body.style.top = `-${scrollY}px`;



        modal.style.display = 'flex';



        // Block background scroll completely

        document.addEventListener('wheel', docWheelHandler, {

            passive: false

        });

        document.addEventListener('touchmove', docWheelHandler, {

            passive: false

        });



        modalBody?.addEventListener('touchstart', modalTouchStart, {

            passive: false

        });

        modalBody?.addEventListener('touchmove', modalTouchMove, {

            passive: false

        });



        modalContent.setAttribute('tabindex', '-1');

        modalContent.focus();

    }



    /* -------------------------

       CLOSE MODAL

    -------------------------- */

    function closeModal() {



        modal.style.display = 'none';



        // Remove lock

        document.removeEventListener('wheel', docWheelHandler);

        document.removeEventListener('touchmove', docWheelHandler);



        modalBody.removeEventListener('touchstart', modalTouchStart);

        modalBody.removeEventListener('touchmove', modalTouchMove);



        document.body.classList.remove('modal-open');

        document.body.style.top = '';



        window.scrollTo(0, scrollY);



        modalContent.removeAttribute('tabindex');

    }



    /* -------------------------

       EVENTS

    -------------------------- */

    if(openBtn) openBtn?.addEventListener('click', openModal);

    if(closeBtn) closeBtn?.addEventListener('click', closeModal);



    // close on outside click

    modal?.addEventListener('click', (e) => {

        if (e.target === modal) closeModal();

    });



    // ESC key

    document.addEventListener('keydown', (e) => {

        if (e.key === "Escape" && modal.style.display === "flex") {

            closeModal();

        }

    });



});
} catch(e) { console.warn('Page script err:', e); }
try {
// const modal1 = document.querySelector('.modal-content-new');



// modal.addEventListener('wheel', function(e) {

//     e.stopPropagation(); // prevent outer scroll from hijacking

// });
} catch(e) { console.warn('Page script err:', e); }
try {
//onst openBtn = document.getElementById('openModal');



// Add active class on click

// if(openBtn) openBtn?.addEventListener('click', function(e) {

//     e.preventDefault();

//     e.stopPropagation(); // prevent closing when clicking the button

//     openBtn.classList.add('active');

// });



// // Remove active class when clicking anywhere else

// document.addEventListener('click', function() {

//     openBtn.classList.remove('active');

// });
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    // Lottie DIV click → submit form
    $('.explore-lottie-submit').on('click', function(e) {
        e.preventDefault();
        $('#footerEnquiryForm').trigger('submit');
    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    $('#footerEnquiryForm').on('submit', function(e) {
        e.preventDefault();

        let valid = true;
        $('.error-text').text('');

        function showError(id, msg) {
            $('#' + id).siblings('.error-text').text(msg);
            valid = false;
        }

        if (!$('#name').val().trim()) showError('name', 'Name is required');
        if (!$('#phone').val().trim()) showError('phone', 'Phone is required');
        if (!$('#email').val().trim()) showError('email', 'Email is required');
        if (!$('#company').val().trim()) showError('company', 'Company is required');
        if (!$('#city').val().trim()) showError('city', 'City is required');
        if (!$('#country').val()) showError('country', 'Country is required');
        if (!$('#postal').val().trim()) showError('postal', 'Postal Code is required');
        if (!$('#subject').val().trim()) showError('subject', 'Subject is required');
        if (!$('#message').val().trim()) showError('message', 'Message is required');

        if (!valid) return;

        $.ajax({
            url: "https://www.imperialfragrances.com/wp-admin/admin-ajax.php",
            type: "POST",
            data: $('#footerEnquiryForm').serialize() + '&action=save_footer_enquiry',
            beforeSend: function() {
                $('.explore-lottie-submit').addClass('loading');
            },
            success: function(res) {
                $('.explore-lottie-submit').removeClass('loading');

                if (res.success) {
                    alert('Thank you! Your enquiry has been sent.');
                    $('#footerEnquiryForm')[0].reset();
                } else {
                    alert(res.data);
                }
            },
            error: function() {
                $('.explore-lottie-submit').removeClass('loading');
                alert('Something went wrong. Please try again.');
            }
        });

    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
const trigger = document.querySelector(".select-trigger");
const options = document.querySelector(".select-options");
const searchInput = document.querySelector(".search input");
const selectedValue = document.querySelector(".selected-value");
const hiddenSelect = document.getElementById("country");

trigger?.addEventListener("click", () => {
    options.style.display = options.style.display === "block" ? "none" : "block";
});

document.querySelectorAll(".select-options li").forEach(item => {
    item?.addEventListener("click", function() {

        const value = this.getAttribute("data-value");
        const text = this.innerText.trim();
        const flag = this.querySelector("img")?.outerHTML || "";

        selectedValue.innerHTML = flag + " " + text;
        hiddenSelect.value = value;

        options.style.display = "none";
    });
});

searchInput?.addEventListener("keyup", function() {
    const filter = this.value.toLowerCase();
    document.querySelectorAll(".select-options li").forEach(li => {
        const text = li.innerText.toLowerCase();
        li.style.display = text.includes(filter) ? "flex" : "none";
    });
});

document.addEventListener("click", function(e) {
    if (!e.target.closest(".custom-select")) {
        options.style.display = "none";
    }
});
} catch(e) { console.warn('Page script err:', e); }
try {
jQuery(document).ready(function($) {

    $('#footerEnquiryForm').on('submit', function(e) {
        e.preventDefault();

        let valid = true;
        $('.error-text').text('');

        function error(id, msg) {
            $('#' + id).siblings('.error-text').text(msg);
            valid = false;
        }

        if (!$('#name').val()) error('name', 'Name required');
        if (!$('#phone').val()) error('phone', 'Phone required');
        if (!$('#email').val()) error('email', 'Email required');
        if (!$('#company').val()) error('company', 'Company required');
        if (!$('#city').val()) error('city', 'City required');
        if (!$('#country').val()) error('country', 'Country required');
        if (!$('#postal').val()) error('postal', 'Postal required');
        if (!$('#subject').val()) error('subject', 'Subject required');
        if (!$('#message').val()) error('message', 'Message required');

        if (!valid) return;

        $.ajax({
            url: "https://www.imperialfragrances.com/wp-admin/admin-ajax.php",
            type: "POST",
            data: $('#footerEnquiryForm').serialize() + '&action=save_footer_enquiry',
            success: function(res) {
                if (res.success) {
                    alert('Form submitted successfully');
                    $('#footerEnquiryForm')[0].reset();
                } else {
                    alert(res.data);
                }
            }
        });

    });

});
} catch(e) { console.warn('Page script err:', e); }
try {
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

      const container1 = null; // handled by custom.js

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });
      renderer.setPixelRatio(window.devicePixelRatio);
      container1.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 3.2);

      function resize() {
        const w = container1.clientWidth;
        const h = container1.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      window.addEventListener("resize", resize);
      resize();

      /* LIGHT */
      scene.add(new THREE.AmbientLight(0xfff1d6, 0.45));
      const sun = new THREE.DirectionalLight(0xfff1d6, 1.4);
      sun.position.set(3, 2, 3);
      scene.add(sun);

      /* EARTH */
      const textureLoader = new THREE.TextureLoader();
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1, 64, 64),
        new THREE.MeshPhongMaterial({
          map: textureLoader.load(
            "/assets/images/earth_atmos_2048.jpg"
          ),
          color: 0xc19a6b,
          emissive: 0x967545,
          emissiveIntensity: 0.25,
          shininess: 18,
        })
      );
      scene.add(earth);

      /* ROTATION */
      let dragRotation = 0;
      const baseRotation = -Math.PI * 0.9;
      let dragging = false;
      let lastX = 0;

      container?.addEventListener("mousedown", (e) => {
        dragging = true;
        lastX = e.clientX;
      });
      window.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        dragRotation += (e.clientX - lastX) * 0.005;
        lastX = e.clientX;
      });
      window.addEventListener("mouseup", () => (dragging = false));

      /* PINS */
      const pins = [];
      const pinSprites = [];
      let PIN_RATIO = 1;

      const pinTexture = textureLoader.load("/assets/images/map-pointer.svg", (tex) => {
        PIN_RATIO = tex.image.width / tex.image.height;
        createPins();
      });
      const glowTexture = textureLoader.load(
        "https://threejs.org/examples/textures/sprites/glow.png"
      );

      function latLonToVector3(lat, lon, r) {
        const phi = ((90 - lat) * Math.PI) / 180;
        const theta = ((lon + 180) * Math.PI) / 180;
        return new THREE.Vector3(
          -r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        );
      }

      function addPin(lat, lon, country, code) {
        const group = new THREE.Group();
        group.position.copy(latLonToVector3(lat, lon, 1.08));
        group.lookAt(0, 0, 0);
        group.userData = { country, code };

        const glow = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color: 0xffd27d,
            transparent: true,
            opacity: 0.6,
            depthWrite: false,
            depthTest: true,
          })
        );
        glow.scale.set(0.35, 0.35, 1);
        group.add(glow);

        const icon = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: pinTexture,
            transparent: true,
            depthWrite: false,
            depthTest: true,
            toneMapped: false,
          })
        );
        icon.scale.set(0.18 * PIN_RATIO, 0.18, 1);
        group.add(icon);

        earth.add(group);
        pins.push(group);
        pinSprites.push(icon);
      }

      function createPins() {
    addPin(18.9894, 73.1175, "Panvel", "in");
    addPin(19.0166, 73.0956, "Kamothe", "in");
    addPin(19.0473, 73.0699, "Kharghar", "in");
    addPin(19.0237, 73.0404, "Belapur", "in");
    addPin(19.0219, 73.0185, "Seawoods", "in");
    addPin(19.0338, 73.0196, "Nerul", "in");
  }

      /* TOOLTIP */
      const tooltip = document.createElement("div");
      Object.assign(tooltip.style, {
        position: "fixed",
        pointerEvents: "none",
        padding: "4px 8px",
        background: "rgba(0,0,0,0.75)",
        color: "#fff",
        borderRadius: "4px",
        fontSize: "15px",
        whiteSpace: "nowrap",
        opacity: 0,
        zIndex: 9999,
        fontFamily: "var(--montserrat)",
      });
      document.body.appendChild(tooltip);

      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      renderer.domElement?.addEventListener("mousemove", (e) => {
        const r = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);

        const visibleSprites = pinSprites.filter((p) => p.parent.visible);
        const hits = raycaster.intersectObjects(visibleSprites, true);

        if (hits.length) {
          const d = hits[0].object.parent.userData;
          tooltip.innerHTML = `<img src="https://flagcdn.com/w20/${d.code}.png" style="margin-right:6px">${d.country}`;
          tooltip.style.opacity = 1;
          tooltip.style.left = e.clientX + 12 + "px";
          tooltip.style.top = e.clientY + 12 + "px";
          renderer.domElement.style.cursor = "pointer";
        } else {
          tooltip.style.opacity = 0;
          renderer.domElement.style.cursor = "default";
        }
      });

      /* BACK-SIDE HIDE */
      const camPos = new THREE.Vector3();
      const pinPos = new THREE.Vector3();
      const earthPos = new THREE.Vector3();

      function updatePinVisibility() {
        camera.getWorldPosition(camPos);
        earth.getWorldPosition(earthPos);

        pins.forEach((pin) => {
          pin.getWorldPosition(pinPos);
          const pinDir = pinPos.clone().sub(earthPos).normalize();
          const camDir = camPos.clone().sub(earthPos).normalize();
          pin.visible = pinDir.dot(camDir) > 0;
        });
      }

      /* LOOP */
      function animate() {
        requestAnimationFrame(animate);
        earth.rotation.y = baseRotation + dragRotation;
        updatePinVisibility();
        renderer.render(scene, camera);
      }
      animate();
} catch(e) { console.warn('Page script err:', e); }
try {
var right = document.getElementsByClassName("right");
      var si = right.length;
      var z = 1;
      turnRight();
      function turnRight() {
        console.log(si, right.length, "RIGHT CLICK");

        if (si >= 1) {
          si--;
        }
        console.log(si, "SII AFTER RIGHT CLICK");
        // ⛔ STOP when si reaches right.length
        if (si === 0) {
          si++;
          return;
        }
        // var si = right.length;
        right[si].classList.add("flip");
        z++;
        right[si].style.zIndex = z;
      }

      function turnLeft() {
        console.log(si, right.length, "LEFT CLICK");
        // if (si === right.length) return;
        if (si < right.length) {
          si++;
        }

        // ⛔ STOP when si reaches right.length
        if (si === right.length) {
          si--;
          return;
        }
        // var si = right.length;
        right[si - 1].className = "right";
        setTimeout(function () {
          right[si - 1].style.zIndex = "auto";
        }, 350);
      }
} catch(e) { console.warn('Page script err:', e); }
try {
(function(fn){ if(document.readyState!=="loading"){fn();} else {document.addEventListener("DOMContentLoaded",fn);} })( () => {
        const video = document.querySelector(".CommitmentvideoWrapper video");

        const soundIcon = document.querySelector("#abtsoundBtn i");
        const playPauseIcon = document.querySelector("#abtplaypause i");
        const fullscreenIcon = document.querySelector("#abtfullscreen i");

        if (!video) return;

        /* 🔊 SOUND */
        document
          .querySelector("#abtsoundBtn")
          .addEventListener("click", (e) => {
            e.stopPropagation();
            video.muted = !video.muted;

            soundIcon.classList.toggle("bi-volume-mute-fill", video.muted);
            soundIcon.classList.toggle("bi-volume-up-fill", !video.muted);
          });

        /* ▶️ PLAY / PAUSE */
        document
          .querySelector("#abtplaypause")
          .addEventListener("click", (e) => {
            e.stopPropagation();

            if (video.paused) {
              video.play();
              playPauseIcon.classList.replace("bi-play-fill", "bi-pause");
            } else {
              video.pause();
              playPauseIcon.classList.replace("bi-pause", "bi-play-fill");
            }
          });

      
      });
} catch(e) { console.warn('Page script err:', e); }
