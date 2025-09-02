
export async function loadModule(name) {
  try {
    const module = await import(`./${name}.js`);
    return module;
  } catch (err) {
    return { error: "Module failed to load." };
  }
}
