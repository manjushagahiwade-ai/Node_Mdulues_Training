export class StringClass {
  static nameHandler(text: string): string[] {
    console.log("Index of 'Enzigma':", text.indexOf('Enzigma'));

    const amIndex = text.indexOf('am');
    if (amIndex !== -1) {
      console.log("Substring 'am':", text.slice(amIndex, amIndex + 2));
    }

    return text.split(' ');
  }
}
