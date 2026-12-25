/** Hands a question to the Selah AI page without putting it in the address, where history and analytics would record it. */
let held = '';
export const carry = (q: string) => { held = q; };
export const takeCarried = () => { const q = held; held = ''; return q; };
