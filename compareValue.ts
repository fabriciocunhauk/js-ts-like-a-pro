type ToBeOrNotToBe = {
    toBe: (val: any) => boolean;
    notToBe: (val: any) => boolean;
};

function expect(val: any): ToBeOrNotToBe {
    const result = {} as ToBeOrNotToBe;

    result.toBe = function(compareVal: any) {
        if (val === compareVal) return true;
        throw new Error("Not Equal");
    };

    result.notToBe = function(compareVal: any) {
        if (val !== compareVal) return true;
        return false;
    };

    return result;
}

console.log(expect(5))