import * as TaskManager from 'expo-task-manager';
import * as BackgroundTask from 'expo-background-task';
import { checkAlerts } from './checkAlerts';

const ALERT_TASK = 'check-alerts'

TaskManager.defineTask(ALERT_TASK, async () => { 
    try{
        await checkAlerts()
        return BackgroundTask.BackgroundTaskResult.Success
    } catch {
        return BackgroundTask.BackgroundTaskResult.Failed
    }
})

export async function registerAlertTask() {
    await BackgroundTask.registerTaskAsync(ALERT_TASK, { minimumInterval: 15 })
}