<template>
  <section class="projects">
    <div class="projects__inner">
      <div class="projects__intertitle">
        <p class="projects__label">{{ t('selectedWork') }}</p>
        <h2 class="projects__heading">{{ t('projectsHeading') }}</h2>
        <p class="projects__intro">{{ t('projectsIntro') }}</p>
      </div>

      <div v-if="projectsLoading && projects.length === 0">{{ t('loading') }}</div>
      <div v-else-if="projectsError" class="api-error" role="alert">
        <p>
          {{ projectsError }}<a href="https://github.com/tia-s" target="_blank" rel="noopener noreferrer">{{ t('githubLink') }}</a>{{ t('projectsErrorSuffix') }}
        </p>
        <button class="api-error__retry" type="button" @click="retryProjects">{{ t('retry') }}</button>
      </div>
      <TransitionGroup v-else name="project-filter" tag="div" class="projects__grid">
        <ProjectCard
          v-for="(project, i) in orderedProjects.slice(0, 2)"
          :key="project.id"
          :project="project"
          :index="i + 1"
          @open="selectedProject = project"
        />
      </TransitionGroup>
      <RouterLink class="projects__all" :to="isFrench ? '/fr/features' : '/features'">
        {{ t('allFeatures') }} <span aria-hidden="true">▸</span>
      </RouterLink>
    </div>

    <ProjectModal
      :project="selectedProject"
      :visible="selectedProject !== null"
      @close="selectedProject = null"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import ProjectCard from './ProjectCard.vue'
import ProjectModal from './ProjectModal.vue'
import { sortProjects, useProjects } from '../composables/usePortfolioApi'
import type { Project } from '../composables/usePortfolioApi'
import { useLanguage } from '../composables/useLanguage'

const { projects, loading: projectsLoading, error: projectsError, retry: retryProjects } = useProjects()
const { language, isFrench, t } = useLanguage()
const selectedProject = ref<Project | null>(null)
const orderedProjects = computed(() => sortProjects(projects.value))

watch(language, () => {
  selectedProject.value = null
})
</script>

<style lang="scss" scoped>
@use '../styles/components/projects';
</style>