<template>
  <div
    class="scene-placeholder"
    :class="`scene-placeholder--${scene}`"
    role="img"
    :aria-label="label"
  >
    <span class="scene-placeholder__sun" aria-hidden="true" />
    <span class="scene-placeholder__horizon" aria-hidden="true" />
    <span class="scene-placeholder__caption">{{ caption }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  scene: string
  label: string
  caption?: string
}>()
</script>

<style lang="scss" scoped>
.scene-placeholder {
  position: relative;
  isolation: isolate;
  display: grid;
  min-height: 260px;
  overflow: hidden;
  place-items: center;
  border: 1px solid var(--color-border);
  background-color: #3c3328;
  background-image:
    radial-gradient(ellipse at 50% 35%, rgba(234, 213, 173, 0.75) 0 1%, transparent 1.5%),
    linear-gradient(180deg, transparent 42%, rgba(23, 21, 17, 0.78) 100%),
    radial-gradient(ellipse at 50% 94%, rgba(189, 154, 101, 0.38), transparent 50%),
    linear-gradient(145deg, #5c5343 0%, #27241f 58%, #71624b 100%);
  box-shadow: inset 0 0 70px rgba(20, 17, 13, 0.48);
  color: #f0e2c7;
  text-align: center;

  &::before {
    position: absolute;
    z-index: -1;
    inset: 12px;
    border: 1px solid rgba(240, 226, 199, 0.42);
    content: '';
  }

  &::after {
    position: absolute;
    z-index: -1;
    inset: 18px;
    border: 1px solid rgba(240, 226, 199, 0.18);
    content: '';
    pointer-events: none;
  }

  &__sun {
    position: absolute;
    top: 24%;
    left: 50%;
    width: clamp(90px, 16vw, 190px);
    aspect-ratio: 1;
    transform: translateX(-50%);
    border: 1px solid rgba(240, 226, 199, 0.3);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(240, 226, 199, 0.22), rgba(240, 226, 199, 0.03) 68%, transparent 70%);
  }

  &__horizon {
    position: absolute;
    right: 7%;
    bottom: 23%;
    left: 7%;
    height: 1px;
    background: rgba(240, 226, 199, 0.35);
    box-shadow: 0 8px 0 rgba(240, 226, 199, 0.12), 0 16px 0 rgba(240, 226, 199, 0.08);
  }

  &__caption {
    align-self: end;
    margin-bottom: 32px;
    color: rgba(240, 226, 199, 0.8);
    font: 12px/1.5 var(--font-mono);
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }

  &--palms,
  &--water {
    background-image:
      radial-gradient(ellipse at 50% 34%, rgba(234, 213, 173, 0.65) 0 1%, transparent 1.5%),
      repeating-linear-gradient(165deg, transparent 0 20px, rgba(240, 226, 199, 0.08) 21px 22px, transparent 23px 34px),
      linear-gradient(180deg, transparent 42%, rgba(23, 21, 17, 0.8) 100%),
      linear-gradient(150deg, #575444, #28251e 62%, #665840);
  }

  &--palms::before {
    background:
      linear-gradient(80deg, transparent 45%, rgba(18, 19, 16, 0.75) 46% 48%, transparent 49%) 4% 5% / 52% 72% no-repeat,
      linear-gradient(115deg, transparent 45%, rgba(18, 19, 16, 0.65) 46% 48%, transparent 49%) 94% 7% / 48% 68% no-repeat;
  }

  &--fruit {
    background-image:
      radial-gradient(ellipse at 38% 47%, rgba(190, 166, 112, 0.7) 0 13%, transparent 14%),
      radial-gradient(ellipse at 56% 43%, rgba(166, 144, 96, 0.75) 0 14%, transparent 15%),
      radial-gradient(ellipse at 69% 52%, rgba(206, 178, 120, 0.64) 0 12%, transparent 13%),
      linear-gradient(150deg, #4d493d, #211e19 72%);
  }

  &--soup {
    background-image:
      radial-gradient(ellipse at 50% 64%, rgba(213, 167, 95, 0.7) 0 19%, rgba(34, 30, 25, 0.9) 20% 27%, transparent 28%),
      radial-gradient(ellipse at 50% 60%, rgba(239, 216, 177, 0.17), transparent 38%),
      linear-gradient(150deg, #4b4438, #211e19 72%);
  }

  &--portrait,
  &--music {
    background-image:
      radial-gradient(ellipse at 50% 33%, rgba(226, 209, 178, 0.3) 0 17%, transparent 18%),
      radial-gradient(ellipse at 50% 99%, rgba(19, 17, 14, 0.92) 0 34%, transparent 35%),
      linear-gradient(145deg, #74664f, #25221d 68%);
  }

  &--music {
    background-image:
      repeating-linear-gradient(90deg, transparent 0 28px, rgba(20,18,14,.32) 29px 31px, transparent 32px 55px),
      radial-gradient(ellipse at 50% 38%, rgba(224, 201, 158, 0.3) 0 14%, transparent 15%),
      linear-gradient(145deg, #635d4b, #211e19 68%);
  }

  &--sunset {
    background-image:
      radial-gradient(ellipse at 50% 58%, rgba(216, 170, 104, .7) 0 8%, transparent 9%),
      linear-gradient(180deg, transparent 53%, rgba(221, 175, 111, .24) 54%, transparent 57%),
      linear-gradient(180deg, #555044, #322b23 65%, #1d1b17);
  }

  &--road {
    background-image:
      linear-gradient(105deg, transparent 44%, rgba(185,162,122,.24) 45% 52%, transparent 53%),
      linear-gradient(75deg, transparent 39%, rgba(18,19,16,.6) 40% 42%, transparent 43%),
      linear-gradient(115deg, transparent 61%, rgba(18,19,16,.55) 62% 64%, transparent 65%),
      linear-gradient(165deg, #66604e, #28241d 72%);
  }

  &--river {
    background-image:
      repeating-linear-gradient(165deg, transparent 0 14px, rgba(229,216,190,.18) 15px 16px, transparent 17px 30px),
      radial-gradient(ellipse at 50% 66%, rgba(176,164,141,.28), transparent 44%),
      linear-gradient(145deg, #5b584a, #25231e 72%);
  }

  &--yard {
    background-image:
      radial-gradient(ellipse at 28% 43%, rgba(105,107,73,.56) 0 18%, transparent 19%),
      radial-gradient(ellipse at 68% 54%, rgba(159,132,79,.62) 0 19%, transparent 20%),
      linear-gradient(150deg, #514a3a, #211e19 72%);
  }
}
</style>
