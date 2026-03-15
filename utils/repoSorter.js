export function sortByRecentActivity(repos) {

    return repos.sort((a, b) => {

        return new Date(b.updated_at) - new Date(a.updated_at);

    });

}