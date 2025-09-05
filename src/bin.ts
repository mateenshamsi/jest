import { app } from './index';

if (require.main === module) {
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
}
