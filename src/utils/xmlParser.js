export const parseXMLToArray = (xmlString, tagName, fields) => {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  const items = Array.from(xmlDoc.getElementsByTagName(tagName));

  return items.map((item) => {
    const obj = {};
    fields.forEach((f) => {
      const el = item.getElementsByTagName(f)[0];
      obj[f] = el ? el.textContent : null;
    });
    return obj;
  });
};
