
import EnvironmentStrategy from './EnvironmentStrategy.ts';

export default class SauceDemoStrategy implements EnvironmentStrategy {
    getBaseUrl(): string {
        return 'https://www.saucedemo.com';
    }
}
