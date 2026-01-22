'use client';

import { useState, KeyboardEvent } from 'react';

// import Image from 'next/image';

export default function Home() {
	const [address, setAddress] = useState('');
	const [result, setResult] = useState<any>(null);
	const [loading, setLoading] = useState(false);

	const handleCheck = async () => {
		setLoading(true);
		setResult(null);

		try {
			const res = await fetch('/api/check', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify({ address }),
			});

			const data = await res.json();
			setResult(data);
		} catch (error) {
			console.error('Błąd podczas sprawdzania stref:', error);
			setResult({ error: 'Wystąpił błąd podczas komunikacji z serwerem.' });
		} finally {
			setLoading(false);
		}
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter' && !loading && address) {
			handleCheck();
		}
	};

	return (
		<div className="min-h-screen flex flex-col">
			<main className="flex-grow flex flex-col items-center justify-center">
				<div className="w-full max-w-xl bg-white dark:bg-slate-900 shadow-md rounded-lg p-6 space-y-4">
					<h1 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
						Snow & Wind Checker
					</h1>
					<p className="text-sm text-slate-500 dark:text-slate-400">
						Wpisz adres, aby sprawdzić strefę obciążenia śniegiem i wiatrem.
					</p>

					<input
						className="w-full border rounded px-3 py-2 text-sm bg-transparent"
						placeholder="np. Wrocław, ul. ..."
						value={address}
						onChange={(e) => setAddress(e.target.value)}
						onKeyDown={handleKeyDown}
					/>

					<button
						onClick={handleCheck}
						disabled={loading || !address}
						className="px-4 py-2 bg-slate-800 hover:bg-slate-700 dark:bg-slate-200 dark:hover:bg-slate-300 dark:text-slate-900 text-white text-sm rounded disabled:opacity-50">
						{loading ? 'Sprawdzam...' : 'Sprawdź'}
					</button>

					{result && !result.error && (
						<div className="mt-4 text-sm space-y-1">
							<div>
								<span className="font-semibold">Strefa śniegu:</span>{' '}
								{result.snow_zone}
							</div>
							<div>
								<span className="font-semibold">Strefa wiatru:</span>{' '}
								{result.wind_zone}
							</div>
							<div className="text-xs text-slate-500 dark:text-slate-400">
								{result.lat?.toFixed(5)}, {result.lon?.toFixed(5)}
							</div>
						</div>
					)}

					{result?.error && (
						<div className="mt-4 text-sm text-red-600 dark:text-red-400">
							{result.error}
						</div>
					)}
				</div>
			</main>
			<footer className="w-full text-center p-4 text-xs text-slate-500 dark:text-slate-400">
				<p>
					© {new Date().getFullYear()} M. Jabłoński. Wszystkie prawa
					zastrzeżone.
				</p>
			</footer>
		</div>
	);
}
