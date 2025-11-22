'use client';
import React, { useEffect, useState } from 'react';

// Типы данных
interface List {
  id: number;
  listItems: string;
  paragraphId: number;
}

interface Paragraph {
  id: number;
  heading: string;
  pageId: number;
  lists?: List[];
}

interface Page {
  id: number;
  header: string;
  pageNameId: number;
  paragraphs?: Paragraph[];
}

interface PageData {
  pages: Page[];
  paragraphs: Paragraph[];
  lists: List[];
}

const Page: React.FC = () => {
    const [pages, setPages] = useState<Page[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Исправьте путь на правильный относительный путь
                const response = await fetch('/app/data/current_data.json');
                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }
                const jsonData: PageData = await response.json();
                
                console.log('Loaded data:', jsonData); // Добавьте для отладки
                
                // Группируем данные
                const groupedPages = jsonData.pages.map(page => ({
                    ...page,
                    paragraphs: jsonData.paragraphs
                        .filter(paragraph => paragraph.pageId === page.id)
                        .map(paragraph => ({
                            ...paragraph,
                            lists: jsonData.lists.filter(list => list.paragraphId === paragraph.id)
                        }))
                }));
                
                setPages(groupedPages);
            } catch (err) {
                console.error('Fetch error:', err); // Добавьте для отладки
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const ulStyle = {
        listStyleType: "circle",
        marginLeft: '3%'
    }

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!pages.length) return <div>No data available</div>;

    return (
        <div>
            <ul>
                {pages.map((page) => (
                    <li key={page.id}>
                        <b>{page.header}</b><br />
                        
                        <ul>
                            {page.paragraphs?.map((paragraph) => (
                                <li key={paragraph.id}>
                                    {paragraph.heading}
                                    {paragraph.lists && paragraph.lists.length > 0 && (
                                        <ul style={ulStyle}>
                                            {paragraph.lists.map((list) => (
                                                <li key={list.id}>{list.listItems}</li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul><br />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Page;