// Keeps one Lenis instance so other files (like the route change) can reach it
let instance = null

export const setLenis = (lenis) => {
  instance = lenis
}

export const getLenis = () => instance
