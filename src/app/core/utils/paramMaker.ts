import { HttpParams } from '@angular/common/http';
// import { formatDateValue } from './dateUtil';

type AnyRecord = Record<string, unknown>;

export function paramMaker<T extends AnyRecord>(data: T | null | undefined): HttpParams {
  let params = new HttpParams();
  if (!data || typeof data !== 'object') return params;

  const append = (key: string, value: unknown) => {
    if (value === null || value === undefined) return;
    // const str =
    //   value instanceof Date ? formatDateValue(value) : String(value);

    const str = String(value);
    params = params.append(key, str);
  };

  for (const [key, value] of Object.entries(data)) {
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item && typeof item === 'object' && !Array.isArray(item)) {
          for (const [itemKey, itemVal] of Object.entries(item as AnyRecord)) {
            append(`${key}[${index}].${itemKey}`, itemVal);
          }
        } else {
          append(`${key}[${index}]`, item);
        }
      });
    } else {
      append(key, value);
    }
  }

  return params;
}
