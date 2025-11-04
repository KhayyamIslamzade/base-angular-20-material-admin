import { FormGroup, ValidationErrors, AbstractControl, ValidatorFn } from '@angular/forms';

/**
 * Created by PanJiaChen on 16/11/18.
 */

/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path: string) {
  return /^(https?:|mailto:|tel:)/.test(path);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUsername(str: string) {
  const reg = /^(?!.*\.\.)(?!.*\.$)[^\W][\w.]{5,32}$/;
  return reg.test(str);
}
/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validPassword(str: string) {
  const reg = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#$^+=!*()@%&]).{8,64}$/;
  return reg.test(str);
}
export function validPasswordLength(str: string) {
  const reg = /^.{8,64}$/;
  return reg.test(str);
}
/**
 * @param {string} url
 * @returns {Boolean}
 */
export function validURL(url: string) {
  const reg =
    /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/;
  return reg.test(url);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validLowerCase(str: string) {
  const reg = /^[a-z]+$/;
  return reg.test(str);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validUpperCase(str: string) {
  const reg = /^[A-Z]+$/;
  return reg.test(str);
}
export function containsUpperCase(str: string) {
  const reg = /.*[A-Z].*/;
  return reg.test(str);
}
export function containsLowerCase(str: string) {
  const reg = /.*[a-z].*/;
  return reg.test(str);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validAlphabets(str: string) {
  const reg = /^[A-Za-z]+$/;
  return reg.test(str);
}
/**
 * @param {string} str
 * @returns {Boolean}
 */
export function validPassowrdSpecialCharacters(str: string) {
  const reg = /^(?=.*[#$^+=!*()@%&].*)/;
  return reg.test(str);
}

/**
 * @param {string} email
 * @returns {Boolean}
 */
export function validEmail(email: string) {
  const reg =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return reg.test(email);
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function isString(str: string | String) {
  if (typeof str === 'string' || str instanceof String) {
    return true;
  }
  return false;
}

/**
 * @param {Array} arg
 * @returns {Boolean}
 */
export function isArray(arg: string) {
  if (typeof Array.isArray === 'undefined') {
    return Object.prototype.toString.call(arg) === '[object Array]';
  }
  return Array.isArray(arg);
}

// custom validator to check that two fields match
export function mustMatch(controlName: string, matchingControlName: string) {
  return (formGroup: FormGroup) => {
    const control = formGroup.controls[controlName];
    const matchingControl = formGroup.controls[matchingControlName];

    if (matchingControl.errors && !matchingControl.errors['mustMatch']) {
      // return if another validator has already found an error on the matchingControl
      return;
    }

    // set error on matchingControl if validation fails
    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({ mustMatch: true });
    } else {
      matchingControl.setErrors(null);
    }
  };
}

export const passwordMatchingValidatior: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  return password?.value === confirmPassword?.value ? null : { isMatching: true };
};
export function emailValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const isValid = validEmail(control.value);
  if (!isValid) return { invalidFormat: !isValid };
  else return null;
}
export function usernameValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const isValid = validUsername(control.value);
  if (!isValid) return { invalidFormat: !isValid };
  else return null;
}

export function fileSize(size: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value) {
      const file: File = control.value;
      if (file) {
        const isValid = file.size <= size;
        if (!isValid)
          return {
            invalidFileSize: {
              valid: !isValid,
              actualSize: file.size,
              maxSize: size,
            },
          };
      }
    }

    return null;
  };
}
export function passwordValidator(control: AbstractControl): { [key: string]: boolean } | null {
  const isValidFormat = validPassword(control.value);
  const validLength = validPasswordLength(control.value);
  const isSpecialCharacterExist = validPassowrdSpecialCharacters(control.value);
  const isUpperAlphabetExist = containsUpperCase(control.value);
  const isLowerAlphabetExist = containsLowerCase(control.value);

  const isValid =
    isValidFormat &&
    validLength &&
    isSpecialCharacterExist &&
    isUpperAlphabetExist &&
    isLowerAlphabetExist;

  if (!isValid)
    return {
      invalidFormat: !isValidFormat,
      invalidLength: !validLength,
      specialCharacterRequired: !isSpecialCharacterExist,
      upperAlphabetRequired: !isUpperAlphabetExist,
      lowerAlphabetRequired: !isLowerAlphabetExist,
    };
  else return null;
}
