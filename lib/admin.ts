export function accessLabel(access: string, full: string, readonly: string) {
  return access === "readonly" ? readonly : full;
}

export function roleLabel(role: string, systemAdmin: string, storeAdmin: string) {
  if (role === "system_admin") return systemAdmin;
  if (role === "store_admin") return storeAdmin;
  return role;
}

export function childIds(items: { id: string; parentId: string | null }[], id: string) {
  const children = new Map<string, string[]>();
  for (const item of items) {
    if (!item.parentId) continue;
    const list = children.get(item.parentId) ?? [];
    list.push(item.id);
    children.set(item.parentId, list);
  }
  const out: string[] = [];
  const stack = [...(children.get(id) ?? [])];
  while (stack.length) {
    const current = stack.pop();
    if (!current || out.includes(current)) continue;
    out.push(current);
    stack.push(...(children.get(current) ?? []));
  }
  return out;
}
