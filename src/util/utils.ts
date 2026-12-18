import rmgRuntime from '@railmapgen/rmg-runtime';

export const downloadAs = (filename: string, type: string, data: any): Promise<void> => {
    const blob = new Blob([data], { type });
    return downloadBlobAs(filename, blob);
};

export const downloadBlobAs = (filename: string, blob: Blob): Promise<void> => {
    if (typeof rmgRuntime.downloadBlobAs === 'function') {
        return rmgRuntime.downloadBlobAs(filename, blob);
    }

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();

    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    return Promise.resolve();
};
