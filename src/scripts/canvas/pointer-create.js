const SHAPE_TOOLS = ['line', 'rect', 'ellipse'];

/**
 * Whether a form-tool pointer down should start a new shape.
 * Hits on an existing Fabric object are left for move/resize.
 *
 * @param {string} tool
 * @param {object|null|undefined} target
 * @returns {boolean}
 */
export function shouldBeginShape(tool, target) {
  return SHAPE_TOOLS.includes(tool) && !target;
}

/**
 * Whether a text-tool pointer down should insert a new IText.
 *
 * @param {object|null|undefined} target
 * @returns {boolean}
 */
export function shouldInsertText(target) {
  return !target;
}
