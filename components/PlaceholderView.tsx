import React from 'react';

export default function PlaceholderView(props: { title: string; description?: string }) {
  return (
    <div className="glass rounded-2xl p-8 border border-white/10 max-w-3xl">
      <h2 className="text-2xl font-bold text-white mb-2">{props.title}</h2>
      <p className="text-gray-300 leading-relaxed">
        {props.description ?? '이 탭은 준비 중입니다. 필요한 자동화 도구를 여기에 계속 추가해 나가면 됩니다.'}
      </p>
    </div>
  );
}
