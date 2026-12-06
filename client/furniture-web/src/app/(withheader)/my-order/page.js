const orders = [
  {
    id: 'FUR-2048',
    date: '12 Aug 2026',
    status: 'Delivered',
    statusClass: 'border-green-200 bg-green-50 text-green-700',
    total: '₹ 8,140',
    items: 3
  },
  {
    id: 'FUR-2047',
    date: '08 Aug 2026',
    status: 'Processing',
    statusClass: 'border-blue-200 bg-blue-50 text-blue-700',
    total: '₹ 3,200',
    items: 1
  },
  {
    id: 'FUR-2046',
    date: '29 Jul 2026',
    status: 'Cancelled',
    statusClass: 'border-red-200 bg-red-50 text-red-700',
    total: '₹ 1,890',
    items: 1
  }
]

export default function MyOrderPage() {
  return (
    <>
      <section className='w-full'>
        <div className='mx-auto max-w-[1140px] border-b border-b-gray-200 px-3'>
          <div className='py-10'>
            <p className='text-center text-4xl font-bold capitalize text-[#242424]'>My Orders</p>
            <div className='mt-2 flex justify-center gap-2 text-sm'>
              <a href='/'>Home</a>
              <span className='text-[#E0B49F]'>&gt; My Orders</span>
            </div>
          </div>
        </div>
      </section>

      <section className='w-full py-10 md:py-14'>
        <div className='mx-auto max-w-[1140px] px-3'>
          <div className='mb-6'>
            <p className='text-sm font-medium uppercase tracking-[0.18em] text-[#C09578]'>Account</p>
            <h1 className='mt-2 text-3xl font-bold text-[#1f1f1f]'>My Orders</h1>
          </div>

          <div className='overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm'>
            <div className='hidden grid-cols-[1fr_1.2fr_1fr_1fr_0.8fr] bg-[#F2F2F2] px-5 py-3 text-sm font-semibold text-[#212121] md:grid'>
              <span>Order</span>
              <span>Date</span>
              <span>Status</span>
              <span>Total</span>
              <span className='text-right'>Action</span>
            </div>

            <div className='divide-y divide-gray-200'>
              {orders.map((order) => (
                <div
                  key={order.id}
                  className='grid grid-cols-1 gap-3 px-5 py-5 text-sm md:grid-cols-[1fr_1.2fr_1fr_1fr_0.8fr] md:items-center'
                >
                  <div>
                    <p className='font-semibold text-[#1f1f1f]'>#{order.id}</p>
                    <p className='mt-1 text-xs text-gray-500 md:hidden'>{order.items} item(s)</p>
                  </div>
                  <p className='text-gray-600'>{order.date}</p>
                  <div>
                    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${order.statusClass}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className='font-semibold text-[#1f1f1f]'>{order.total}</p>
                  <div className='md:text-right'>
                    <a
                      href='/order-details'
                      className='inline-flex rounded-md bg-[#C09578] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#212121]'
                    >
                      View
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
