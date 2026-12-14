
import EnvironmentStrategy from './EnvironmentStrategy.ts';

export default class StagingStrategy implements EnvironmentStrategy {
    getBaseUrl(): string {
        return process.env.STAGING_URL ?? 'https://www.saucedemo.com';
    }
}
