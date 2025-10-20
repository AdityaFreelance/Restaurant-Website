
import React, { useState, useEffect } from 'react';
import { generateChefSpecial } from '../services/geminiService';
import Button from './Button';

interface Special {
    title: string;
    description: string;
}

const ChefSpecial: React.FC = () => {
    const [special, setSpecial] = useState<Special | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSpecial = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await generateChefSpecial();
            setSpecial(result);
        } catch (err) {
            setError('Could not fetch a new special. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        fetchSpecial();
    }, []);

    return (
        <div className="bg-gray-100 p-8 md:p-12 text-center rounded-sm">
            <h3 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-2">Chef's Daily Inspiration</h3>
            <div className="min-h-[120px] flex flex-col justify-center items-center my-4">
                {isLoading ? (
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-48 mb-4 mx-auto"></div>
                        <div className="h-4 bg-gray-200 rounded w-64 mx-auto"></div>
                        <div className="h-4 bg-gray-200 rounded w-56 mt-2 mx-auto"></div>
                    </div>
                ) : error ? (
                    <p className="text-red-600">{error}</p>
                ) : special ? (
                    <>
                        <h4 className="text-3xl font-serif text-gray-900 mb-2">{special.title}</h4>
                        <p className="max-w-prose mx-auto text-gray-600">{special.description}</p>
                    </>
                ) : null}
            </div>
            <Button onClick={fetchSpecial} disabled={isLoading} variant="secondary" size="sm">
                {isLoading ? 'Thinking...' : 'Ask The Chef'}
            </Button>
        </div>
    );
};

export default ChefSpecial;
