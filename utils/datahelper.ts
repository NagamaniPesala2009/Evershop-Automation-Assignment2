import fs from 'fs';
import path from 'path';

export function getUniqueProductData() {
  const filePath = path.join(__dirname, '../utils/testdatacreatenewproduct.json');
  const rawData = fs.readFileSync(filePath, 'utf-8');
  const data = JSON.parse(rawData);

  // Generate a unique suffix using timestamp 
  const uniqueSuffix = Date.now();

  // Append unique identifiers to key fields
  const uniqueData = {
    generalinfo: {
      ...data.generalinfo,
      name: `${data.generalinfo.name}_${uniqueSuffix}`,
      SKU: `${data.generalinfo.SKU}_${uniqueSuffix}`,
      updatedname : `${data.generalinfo.updatedname || data.generalinfo.updatename}_${uniqueSuffix}`
    },
    SEO: {
      ...data.SEO,
      urlkey: `${data.SEO.urlkey}_${uniqueSuffix}`
    }
  };

  return uniqueData;
}
