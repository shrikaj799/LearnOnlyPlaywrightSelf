import { test, expect} from '@playwright/test';
import path from 'path';

test.describe('File Downalod Code',() =>{

    test.beforeEach(async({page}) => {
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/upload-download');
    });


    test("Verify the download button is working, we are able to save the file.", async ({ page}) => {


        // Event happned, we need to capture, similar to the JS Alert. 
        // page.on('')
        
        const [staticDowload] = await Promise.all([
            page.waitForEvent('download'),
            page.getByTestId('download-static').click()
        ]);
        
        const filePath = path.join('out', staticDowload.suggestedFilename());
        await staticDowload.saveAs(filePath);
      


    });

});

/*Note 
The Asynchronous Race Condition: In web automation, clicking a download button triggers the download immediately. If we write await click() and then await waitForEvent('download'), the download event might occur before Playwright starts listening for it, leading to a timed-out test.
Promise.all: To solve this race condition, we start listening for the event and click the button at the same time using Promise.all:
page.waitForEvent('download') sets up a listener for the download event.
page.getByTestId('download-static').click() triggers the click on the element with the test ID 'download-static'.
Destructuring: Promise.all returns an array of resolved values. The first promise resolved is the Download object, which is extracted and assigned to the variable staticDowload.

*/