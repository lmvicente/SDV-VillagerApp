import type { Villager } from './types/villagertype';

export async function getVillagerData(villagerName: string): Promise<Villager | null> {
    const response = await fetch(`https://sdv-villagerapi.onrender.com/villager/${villagerName}`);
    
    if (!response.ok) {
        return null;
    }
    
    const data: Villager = await response.json();
    return data;
}

// TODO: Create a type for the birthday response if needed
export async function getClosestBirthdays(season: string, day: number) {
    const response = await fetch(`https://sdv-villagerapi.onrender.com/birthdays/${season}/${day}`);
    const data = await response.json();
    return data;
}
