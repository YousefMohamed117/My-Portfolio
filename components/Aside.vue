<template>
  <aside class="relative z-10">
    <nav>
      <div class="links">
        <div
          class=""
          data-aos="fade-down"
          data-aos-duration="1000"
          data-aos-delay="300"
          data-aos-offset="200"
        >
          <div class="link">
            <a href="#home"><p>Home</p></a>
            <span class="line"></span>
          </div>
        </div>
        <div
          class=""
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
          data-aos-offset="200"
        >
          <div class="link">
            <a href="#projects"><p>Projects</p></a>
            <span class="line"></span>
          </div>
        </div>
      </div>
    </nav>
  </aside>
</template>

<script setup>
const currentSectionId = ref(null);
onMounted(() => {
  document
    .querySelector(".scroller")
    .addEventListener("scroll", updateCurrentSectionId);
  document.querySelectorAll(".links .link").forEach((link) => {
    link.addEventListener("click", (e) => {
      document.querySelectorAll(".links .link").forEach((link) => {
        if (link !== e.currentTarget) {
          link.classList.remove("active");
        }
      });
      link.classList.toggle("active");
    });
  });

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", updateCurrentSectionId);
    document
      .querySelector(".scroller")
      .removeEventListener("scroll", updateCurrentSectionId);
  });
});
const updateCurrentSectionId = () => {
  const scrollY = window.scrollY || document.documentElement.scrollTop;
  document.querySelectorAll(".scroller section").forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (
      rect.top <= window.innerHeight / 2 &&
      rect.bottom >= window.innerHeight / 2
    ) {
      currentSectionId.value = section.id;
      if (currentSectionId.value == "projects") {
        document.querySelector("aside").classList.add("side");
      } else {
        document.querySelector("aside").classList.remove("side");
      }
    }
  });
};
</script>

<style lang="scss">
.links {
  position: absolute;
  top: 50vh;
  left: 0;
  transform: translateY(-50%);
  .link {
    margin: 0 -50px;
    transform: rotate(90deg);
    transition: 0.3s;
    cursor: pointer;
    height: 200px;
    width: 200px;

    .line {
      display: block;
      width: 150px;
      height: 5px;
      background-color: var(--primary);
      transition: 0.3s;
    }
    p {
      font-size: 50px;
      opacity: 0;
      transition: 0.3s;
      transform: translateY(-30px);
    }
    @media (max-width: 1280px) {
      p {
        font-size: 40px;
      }
    }
    @media (max-width: 991px) {
      p {
        font-size: 35px;
      }
    }
    &:hover,
    &.active {
      transform: rotate(0) translateX(100px);
      .line {
        width: 0;
      }
      p {
        opacity: 1;
        transform: translateX(0);
      }
    }
  }
}
@media (max-width: 767px) {
  .links {
    .link {
      margin: 0 -150px;
      p {
        transform: translateY(30px);
      }
      &:hover,
      &.active {
        transform: rotate(90deg);
        .line {
          transform: translateY(20px);
          width: 150px;
        }
        p {
          opacity: 1;
          transform: translateX(0);
        }
      }
    }
  }
}
@media (max-width: 567px) {
  .links {
    .link {
      p {
        font-size: 28px;
      }
      &:hover,
      &.active {
        transform: rotate(90deg);
        .line {
          transform: translateY(20px);
          width: 150px;
        }
        p {
          opacity: 1;
          transform: translateY(12px);
        }
      }
    }
  }
}
aside.side .links {
  .link {
    margin: 0 -130px;

    p {
      transform: translateY(30px);
      font-size: 40px;
    }
    &:hover,
    &.active {
      transform: rotate(90deg);
      transition-delay: 100ms;
      .line {
        transform: translateY(40px);
      }
      p {
        opacity: 1;
        transform: translateY(25px);
        transition-delay: 100ms;
      }
      @media (max-width: 767px) {
        p {
          font-size: 35px;
        }
      }
    }
  }
}

@media (max-width: 425px) {
  .links{
    display: none;
  }
}
</style>
