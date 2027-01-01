// Semua demo kelas berjalan sebagai satu berkas Main.java di browser maupun JDK.
export function program(body, { imports = '', methods = '', throws = '' } = {}) {
    const lines = body.split('\n').map(line => line ? `        ${line}` : '').join('\n');
    return `${imports && imports + '\n\n'}public class Main {\n${methods && methods + '\n\n'}    public static void main(String[] args)${throws} {\n${lines}\n    }\n}`;
}
