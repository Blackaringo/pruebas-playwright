import { Locator, Page } from "@playwright/test";

class MainPage {

    page: Page;
    searchBar: Locator;
    userNameText: Locator;
    followButton: Locator;
    followList: Locator;

    constructor(page:Page) {
        this.page = page;
        this.searchBar= page.getByTestId('search-bar');
        this.userNameText = page.locator('#root > main > section:nth-child(4) > div > article.sc-dkrFOg.bHWDWn > header > div > h4');
        this.followButton = page.locator('#root > main > section:nth-child(4) > div > article.sc-dkrFOg.bHWDWn > header > a');
        this.followList = page.locator('#root > main > section:nth-child(4) > div > article.sc-hLBbgP.cYMlzc > div');

    }

    navigate() {
        return this.page.goto('https://gh-users-search.netlify.app/');
    }

    async searchUser(username: string) {
        await this.navigate();
        await this.searchBar.fill(username);
        await this.searchBar.press('Enter');
    }

    async followUser() {
        await this.followButton.click();
    }
}

export default MainPage;