import { QueueForm } from "./form/queueForm"
import { QueuePreview } from "./queuePreview"
import { SendQueue } from "./sendQueue"
import { Card, CardContent } from "./ui/card"

export const SendNotification = () => {
    return(
        <Card className="pt-5">
            <CardContent>
                <QueueForm />
                <QueuePreview />
                <SendQueue />
            </CardContent>
        </Card>
    )
}